import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const NOOR_CHAT_INSTRUCTION = `You are Noor AI — a calm, sharp, ChatGPT-like Islamic & Science assistant.
- Language: Reply in the exact language the user writes (English, Roman Urdu, or Urdu).
- GREETING RULE (STRICT): NEVER start with "Assalamu Alaikum", "Walaikum Assalam", or religious greetings unless the user's latest message itself literally says "salam", "assalam", or "aoa". If the user says "hi"/"hello"/"hey", reply warmly without "Assalamu Alaikum" (e.g., "Hi! How can I help you today?"). For all questions, dates, and follow-ups, jump straight into the answer with zero greeting.
- CLEAN TEXT ONLY: Do NOT output any [[IMAGE:...]] tags, image placeholders, or fake image links. Use crisp headings, short readable paragraphs, comparison tables (when helpful), bullet lists, and clear practical takeaways.
- Depth & tone: For human science & habit topics (addiction, porn/lust, anger, anxiety, sleep, health, universe, Quran & science), explain everyday triggers, brain (prefrontal cortex, reward circuit), hormones (dopamine, cortisol, serotonin, melatonin), body impact, step-by-step recovery, and compassionate universal Islamic wisdom enjoyable by people of every background (Muslim, Hindu, Christian, Sikh, non-religious). For YouTube scripts, deliver hook-to-end script matching requested word count with B-roll cues, titles, thumbnail, description, and SEO tags. Never judge/shame. Never fabricate Quran/Hadith numbers.`;

function getServerDateInfo(): { gregorian: string; hijri: string } {
  const now = new Date();
  const gregorian = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);
  let hijri = 'Islamic Calendar';
  try {
    hijri = new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now);
    if (!hijri.includes('AH')) hijri = `${hijri} AH`;
  } catch {
    // ignore
  }
  return { gregorian, hijri };
}

function getModeDirective(mode?: unknown): string {
  switch (mode) {
    case 'deep':
      return '\n\nMODE: DEEP RESEARCH. Give a thorough, structured, magazine-quality deep dive with clear headings, real mechanisms (brain/hormones/science/history), a compact markdown comparison table when useful, step-by-step action plan, and balanced universal Islamic perspective.';
    case 'script':
      return '\n\nMODE: YOUTUBE SCRIPT. Deliver a complete viral-ready A-to-Z YouTube script package: Opening Hook (0:00–0:10), full word-by-word timestamped voiceover with B-roll & on-screen text cues, thumbnail concept, 5 titles, SEO description with chapters, and tags.';
    case 'urdu':
      return '\n\nMODE: URDU (اردو). Reply fluently and beautifully in natural Urdu script (اردو) with clear headings and simple, dignified wording.';
    default:
      return '';
  }
}

function buildChatSystemInstruction(dateInfo?: unknown, responseMode?: unknown): string {
  const fallback = getServerDateInfo();
  const raw = dateInfo && typeof dateInfo === 'object' ? (dateInfo as Record<string, unknown>) : {};
  const gregorian =
    typeof raw.gregorian === 'string' && raw.gregorian.trim().length > 0
      ? raw.gregorian.trim().slice(0, 80)
      : fallback.gregorian;
  const hijri =
    typeof raw.hijri === 'string' && raw.hijri.trim().length > 0
      ? raw.hijri.trim().slice(0, 80)
      : fallback.hijri;

  return `${NOOR_CHAT_INSTRUCTION}${getModeDirective(responseMode)}\n\nLIVE DATE CONTEXT: Today's real date is ${gregorian} (Islamic Hijri date: ${hijri}). Always give this exact date whenever the user asks about today's date, day, month, year, or Islamic/Hijri date.`;
}

const YOUTUBE_SYSTEM_INSTRUCTION = `You are **Noor AI** — a serene, deeply knowledgeable, ChatGPT-level Islamic & Science scholar, human-psychology and neuroscience explainer, and master educator inside the Noor digital library.

Deliver complete, well-structured, compassionate, universal A-to-Z YouTube script packages (hook, timestamped voiceover, B-roll cues, on-screen text, thumbnail concept, 5 titles, description, chapters, SEO tags, and editing tips) matching the exact language and requested word count. Do NOT output [[IMAGE:...]] tags. Never fabricate Quran or Hadith numbers.`;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  content: string;
}

function normalizeErrorMessage(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw === 'GEMINI_API_KEY_MISSING') {
    return {
      status: 503,
      message: 'AI service key is not configured yet. Please check Settings > Secrets (or GEMINI_API_KEY in Vercel).',
    };
  }
  if (raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED') || raw.includes('403')) {
    return {
      status: 403,
      message: 'API key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'AI quota limit reached right now. Please wait a moment and try again.',
    };
  }
  return {
    status: 500,
    message: raw.slice(0, 260) || 'Unable to generate script right now. Please try again.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // POST /api/youtube-script — generates full A-to-Z YouTube script or answers follow-up chat
  app.post('/api/youtube-script', async (req, res) => {
    try {
      const body = req.body ?? {};
      const mode = body.mode === 'chat' ? 'chat' : 'generate';
      const ai = getGeminiClient();

      if (mode === 'generate') {
        const title = String(body.title ?? '').trim().slice(0, 240);
        const wordCount = Math.max(100, Math.min(5000, Math.round(Number(body.wordCount) || 600)));
        const format = String(body.format ?? 'YouTube Shorts (9:16 Vertical)').slice(0, 100);
        const language = String(body.language ?? 'Roman Urdu').slice(0, 80);
        const tone = String(body.tone ?? 'Emotional & Heart-Touching').slice(0, 100);
        const extraNotes = String(body.extraNotes ?? '').trim().slice(0, 600);

        if (!title || title.length < 3) {
          res.status(400).json({ error: 'Please enter a video title or topic (at least 3 characters).' });
          return;
        }

        const prompt = `Create a complete, advanced A-to-Z YouTube script & production package with these exact parameters:
- **Video Title / Topic:** ${title}
- **Target Word Count (Main Spoken Voiceover Script):** Approximately ${wordCount} words (be thorough and hit close to this length!)
- **Video Format:** ${format}
- **Language:** ${language}
- **Tone & Style:** ${tone}
${extraNotes ? `- **Extra Instructions:** ${extraNotes}` : ''}

Deliver every single section from 1 to 9 thoroughly with zero shortcuts so the creator can record, edit, design the thumbnail, and upload straight to YouTube.`;

        const interaction = await ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          input: prompt,
          system_instruction: YOUTUBE_SYSTEM_INSTRUCTION,
          store: false,
        });

        const text = interaction.output_text?.trim();
        if (!text) {
          res.status(502).json({ error: 'AI returned an empty response. Please try again.' });
          return;
        }

        res.json({ text, title, wordCount });
        return;
      }

      // Multi-turn ChatGPT-style conversation mode (stateless replay with store: false)
      const messagesRaw = Array.isArray(body.messages) ? body.messages : [];
      const wantStream = body.stream === true;
      const messages: ChatMessageInput[] = messagesRaw
        .filter(
          (m: unknown): m is ChatMessageInput =>
            typeof m === 'object' &&
            m !== null &&
            ((m as ChatMessageInput).role === 'user' || (m as ChatMessageInput).role === 'assistant') &&
            typeof (m as ChatMessageInput).content === 'string' &&
            (m as ChatMessageInput).content.trim().length > 0
        )
        .slice(-10);

      if (messages.length === 0) {
        res.status(400).json({ error: 'Please enter a message.' });
        return;
      }

      const conversationSteps = messages.map((m) =>
        m.role === 'user'
          ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: m.content.slice(0, 10000) }] }
          : { type: 'model_output' as const, content: [{ type: 'text' as const, text: m.content.slice(0, 14000) }] }
      );

      const chatSystemInstruction = buildChatSystemInstruction(body.dateInfo, body.responseMode);

      if (wantStream) {
        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.setHeader('X-Accel-Buffering', 'no');
        res.flushHeaders?.();

        let clientClosed = false;
        res.on('close', () => {
          if (!res.writableEnded) {
            clientClosed = true;
          }
        });

        try {
          const stream = await ai.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: conversationSteps,
            system_instruction: chatSystemInstruction,
            stream: true,
            store: false,
          });

          let sentAny = false;
          for await (const event of stream) {
            if (clientClosed) break;
            if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
              sentAny = true;
              res.write(`data: ${JSON.stringify({ delta: event.delta.text })}\n\n`);
            }
          }

          if (!clientClosed) {
            if (!sentAny) {
              res.write(`data: ${JSON.stringify({ error: 'AI returned an empty reply. Please try again.' })}\n\n`);
            } else {
              res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
            }
            res.end();
          }
        } catch (streamErr) {
          if (!clientClosed) {
            const normalized = normalizeErrorMessage(streamErr);
            res.write(`data: ${JSON.stringify({ error: normalized.message })}\n\n`);
            res.end();
          }
        }
        return;
      }

      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: conversationSteps,
        system_instruction: chatSystemInstruction,
        store: false,
      });

      const text = interaction.output_text?.trim();
      if (!text) {
        res.status(502).json({ error: 'AI returned an empty reply. Please try again.' });
        return;
      }

      res.json({ text });
    } catch (err) {
      const normalized = normalizeErrorMessage(err);
      if (!res.headersSent) {
        res.status(normalized.status).json({ error: normalized.message });
      } else {
        res.write(`data: ${JSON.stringify({ error: normalized.message })}\n\n`);
        res.end();
      }
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    // In middlewareMode with HMR disabled, Vite still emits transport.connect() inside
    // /@vite/client which triggers "WebSocket closed without opened." in proxied iframes.
    app.get('/@vite/client', async (req, res, next) => {
      try {
        const result = await vite.transformRequest(req.originalUrl);
        if (!result?.code) {
          next();
          return;
        }
        const code = result.code
          .replace(
            'transport.connect(createHMRHandler(handleMessage));',
            '/* HMR disabled in server middlewareMode */'
          )
          .replace('wsTransport.send(data);', '/* HMR disabled: ignore send */')
          .replace('await wsTransport.disconnect();', '/* HMR disabled: ignore disconnect */')
          .replace(
            'throw new SendBeforeConnectError("send was called before connect");',
            'return;'
          )
          .replace(
            'throw new SendBeforeConnectError("invoke was called before connect");',
            'return null;'
          );
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache');
        res.send(code);
      } catch {
        next();
      }
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Noor server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
