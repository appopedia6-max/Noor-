import { GoogleGenAI } from '@google/genai';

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

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error:
        'GEMINI_API_KEY is missing on Vercel. Add GEMINI_API_KEY in Vercel Project Settings → Environment Variables, then Redeploy the project.',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {});
    const mode = body.mode === 'chat' ? 'chat' : 'generate';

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

      const prompt = `Create a complete, advanced A-to-Z YouTube script & production package:
- Video Title / Topic: ${title}
- Target Word Count (Main Spoken Voiceover Script): Approximately ${wordCount} words
- Video Format: ${format}
- Language: ${language}
- Tone & Style: ${tone}
${extraNotes ? `- Extra Instructions: ${extraNotes}` : ''}

Deliver all 9 sections thoroughly with timestamps, voiceover text, B-roll/visual cues, on-screen text, thumbnail concept, SEO titles, description, tags, and editing checklist.`;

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
      res.status(200).json({ text, title, wordCount });
      return;
    }

    const messagesRaw = Array.isArray(body.messages) ? body.messages : [];
    const wantStream = body.stream === true;
    const messages = messagesRaw
      .filter(
        (m: any) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-10);

    if (messages.length === 0) {
      res.status(400).json({ error: 'Please enter a message.' });
      return;
    }

    const conversationSteps = messages.map((m: any) =>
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
      if (typeof res.on === 'function') {
        res.on('close', () => {
          if (!res.writableEnded) {
            clientClosed = true;
          }
        });
      }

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
          const raw = streamErr instanceof Error ? streamErr.message : String(streamErr);
          const msg =
            raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED') || raw.includes('403')
              ? 'GEMINI_API_KEY on Vercel is invalid or lacks permission. Please verify it in Vercel Project Settings → Environment Variables and Redeploy.'
              : raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')
                ? 'AI quota limit reached right now. Please wait a moment and try again.'
                : raw.slice(0, 260) || 'Unable to generate reply right now.';
          res.write(`data: ${JSON.stringify({ error: msg })}\n\n`);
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
    res.status(200).json({ text });
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: raw.slice(0, 260) || 'Unable to generate reply.' })}\n\n`);
      res.end();
      return;
    }
    if (raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED') || raw.includes('403')) {
      res.status(403).json({
        error: 'GEMINI_API_KEY on Vercel is invalid or lacks permission. Please verify it in Vercel Project Settings → Environment Variables and Redeploy.',
      });
      return;
    }
    if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
      res.status(429).json({ error: 'AI quota limit reached right now. Please wait a moment and try again.' });
      return;
    }
    res.status(500).json({ error: raw.slice(0, 260) || 'Unable to generate script right now.' });
  }
}
