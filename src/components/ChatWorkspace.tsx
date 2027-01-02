import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  CalendarDays,
  CalendarHeart,
  Check,
  Clapperboard,
  Clock,
  Compass,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Heart,
  Layers,
  Loader2,
  Mic,
  MicOff,
  PanelLeft,
  PanelLeftClose,
  Pencil,
  Pin,
  Plus,
  RefreshCw,
  Repeat,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  Users,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react';
import { DailyIslamicCard } from './DailyIslamicCard';
import { detectUrduScript, RichMessageContent } from './RichMessageContent';
import { useApp } from '../context/AppContext';
import { useBookmarks } from '../context/BookmarksContext';
import { ARTICLES_DATA, getTodayFeaturedArticle } from '../data/articlesData';
import { getSavedHijriOffset, getTodayDates, saveHijriOffset } from '../lib/islamicDate';
import type { Route } from '../types';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

type ResponseMode = 'standard' | 'deep' | 'script' | 'urdu';

interface SavedChat {
  id: string;
  title: string;
  createdAt: number;
  pinned?: boolean;
  messages: ChatTurn[];
}

const RESPONSE_MODES: { id: ResponseMode; label: string; hint: string }[] = [
  { id: 'standard', label: 'Standard', hint: 'Fast & clear answers' },
  { id: 'deep', label: 'Deep', hint: 'In-depth analysis & comparison tables' },
  { id: 'script', label: 'Script', hint: 'A-to-Z YouTube script package' },
  { id: 'urdu', label: 'اردو', hint: 'Reply in natural Urdu script' },
];

const STORAGE_KEY = 'noor_yt_ai_scripts_v1';

interface TopicGroup {
  id: string;
  label: string;
  prompts: { title: string; subtitle: string; prompt: string }[];
}

const TOPIC_GROUPS: TopicGroup[] = [
  {
    id: 'mind',
    label: 'Mind & Habits',
    prompts: [
      {
        title: 'Breaking Porn & Compulsive Habits',
        subtitle: 'Brain, dopamine, hormones & compassionate Islamic wisdom',
        prompt:
          'Insan porn aur buri aadat se kaise bache? Hamari galtiyan, dimag (prefrontal cortex), hormones (dopamine, cortisol, serotonin), jism ke parts par asar, step-by-step recovery aur Islam ka rasta detail mein samjhao — aise universal andaaz mein ke Hindu aur non-Muslim dost bhi shauk se sunein.',
      },
      {
        title: 'Managing Anger & Anxiety',
        subtitle: 'Stress hormones, nervous system & prophetic calm',
        prompt:
          'When anger or anxiety strikes, what happens inside the brain, cortisol, and nervous system? Explain the science clearly alongside a comparison table, practical steps, and universal Islamic wisdom for inner peace.',
      },
      {
        title: 'Dopamine Detox & Focus',
        subtitle: 'Why scrolling drains willpower and how to rebuild clarity',
        prompt:
          'Explain how constant phone scrolling affects dopamine, attention span, and willpower — and connect modern neuroscience with timeless Islamic habits of mindfulness, restraint, and deep focus.',
      },
    ],
  },
  {
    id: 'science',
    label: 'Quran & Science',
    prompts: [
      {
        title: 'Iron from the Stars',
        subtitle: 'Supernovas, Earth’s core & Surah Al-Hadid',
        prompt:
          'Explain how iron is forged in massive stars and supernovas, why Earth depends on iron, and reflect thoughtfully on Surah Al-Hadid. Keep it scientifically accurate and engaging.',
      },
      {
        title: 'Where Two Oceans Meet',
        subtitle: 'Density, salinity barriers & Surah Ar-Rahman',
        prompt:
          'Explain the real oceanography behind why distinct water masses meet without instantly mixing (density, temperature, salinity), and reflect thoughtfully on the Quranic imagery in Surah Ar-Rahman.',
      },
      {
        title: 'Sleep, Circadian Rhythm & Tahajjud',
        subtitle: 'Melatonin, rest cycles & quiet pre-dawn reflection',
        prompt:
          'Neend ki science, circadian rhythm, melatonin hormone aur raat ke sukoon (Tahajjud) ka dimag aur jism par kya asar hota hai? Detail aur aasan alfaz mein comparison table ke saath samjhao.',
      },
    ],
  },
  {
    id: 'life',
    label: 'Islam & Life',
    prompts: [
      {
        title: 'Healing Foods & Fasting',
        subtitle: 'Honey, olive oil, black seed & metabolic renewal',
        prompt:
          'Explore the nutritional science behind honey, olives, black seeds, and intermittent fasting, alongside how classical Islamic tradition views moderation, gratitude, and caring for the body.',
      },
      {
        title: 'Science of Prayer & Stillness',
        subtitle: 'How structured pause and breath calm the body',
        prompt:
          'How do daily prayer, slow recitation, posture, and quiet moments of gratitude affect stress, heart rate, and emotional resilience? Explain respectfully for readers of all backgrounds.',
      },
      {
        title: 'Golden Age of Islamic Science',
        subtitle: 'Optics, medicine, astronomy & the House of Wisdom',
        prompt:
          'Take me on an engaging tour of the Islamic Golden Age — Ibn al-Haytham, Ibn Sina, Al-Khwarizmi, and how curiosity united science and faith.',
      },
    ],
  },
  {
    id: 'scripts',
    label: 'Video Scripts',
    prompts: [
      {
        title: '1200-Word Script: Sleep & Peace',
        subtitle: 'Hook, voiceover, B-roll cues, titles & SEO tags',
        prompt:
          '1200 words ki Roman Urdu YouTube script likho: Neend ki science, cortisol stress hormone aur Tahajjud ka sukoon — strong hook se end tak complete script, B-roll cues, thumbnail text, 5 titles aur SEO description ke saath.',
      },
      {
        title: '60s Short: Brain & Gratitude',
        subtitle: 'High-retention vertical script in Roman Urdu',
        prompt:
          'Ek 60-second YouTube Shorts script likho (160 words, Roman Urdu): Shukr (gratitude) aur Alhamdulillah kehne se dimag mein serotonin aur dopamine kaise badalte hain — hook, visuals aur caption ke saath.',
      },
      {
        title: '1000-Word Script: Iron & Cosmos',
        subtitle: 'Universal English storytelling for wide audiences',
        prompt:
          'Write a 1000-word YouTube documentary script in clear, captivating English about how iron was forged inside stars and how Quranic reflection invites awe of the universe — include opening hook, timestamps, B-roll cues, thumbnail ideas, and SEO tags.',
      },
    ],
  },
];

const FOLLOW_UP_CHIPS = [
  'Explain the science in deeper detail',
  'Give practical daily steps I can start today',
  'Explain this clearly in Urdu',
  'Turn this into a YouTube video script',
];

const EXPLORE_LIBRARY: {
  label: string;
  sub: string;
  route: Route;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}[] = [
  { label: '3D Ayat Studio', sub: '3D Edit & Animations', route: { page: 'studio' }, icon: Layers },
  { label: 'The Quran', sub: '114 Surahs · Audio', route: { page: 'quran' }, icon: BookOpen },
  { label: 'Hadith', sub: '9 Authentic Books', route: { page: 'hadith' }, icon: Compass },
  { label: 'Articles', sub: 'English & اردو', route: { page: 'articles' }, icon: FileText },
  { label: 'History', sub: '35 Prophets & Eras', route: { page: 'history' }, icon: Clock },
  { label: 'Masnoon Duas', sub: 'Daily Supplications', route: { page: 'duas' }, icon: Heart },
  { label: 'Durood Shareef', sub: '24 Salawat', route: { page: 'durood' }, icon: Sparkles },
  { label: 'Namaz Guide', sub: 'Method & Rakats', route: { page: 'namaz' }, icon: Layers },
  { label: '6 Kalmas', sub: 'Arabic, EN & UR', route: { page: 'kalmas' }, icon: ShieldCheck },
  { label: 'Learn Quran', sub: 'Qaida A–Z Audio', route: { page: 'learn-quran' }, icon: GraduationCap },
  { label: 'Tasbeeh', sub: 'Zikr Counter', route: { page: 'tasbeeh' }, icon: Repeat },
  { label: 'Muslim Names', sub: '563 Meanings', route: { page: 'names' }, icon: Users },
];

function loadSavedChats(): SavedChat[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 30) : [];
  } catch {
    return [];
  }
}

function saveChats(list: SavedChat[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
  } catch {
    // storage full
  }
}

interface ChatWorkspaceProps {
  variant: 'home' | 'chat';
  onActiveChatChange?: (hasActiveChat: boolean) => void;
}

export const ChatWorkspace: React.FC<ChatWorkspaceProps> = ({ variant, onActiveChatChange }) => {
  const { navigate, showToast, lastRead, offlineSurahIds } = useApp();
  const { bookmarks } = useBookmarks();

  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | 'all' | null>(null);

  const [savedChats, setSavedChats] = useState<SavedChat[]>(() => loadSavedChats());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<string>('mind');
  const [responseMode, setResponseMode] = useState<ResponseMode>('standard');
  const [historyQuery, setHistoryQuery] = useState('');
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [isListening, setIsListening] = useState(false);

  const speechSupported =
    typeof window !== 'undefined' &&
    Boolean((window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition);
  const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Desktop sidebar open by default on wide screens in chat mode, collapsible anytime
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(variant === 'chat');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [hijriOffset, setHijriOffset] = useState<number>(() => getSavedHijriOffset());
  const [adjustDateOpen, setAdjustDateOpen] = useState(false);

  const today = useMemo(() => getTodayDates(new Date(), hijriOffset), [hijriOffset]);
  const todayArticle = useMemo(() => getTodayFeaturedArticle(), []);
  const activeTopic = TOPIC_GROUPS.find((t) => t.id === activeTopicId) ?? TOPIC_GROUPS[0];

  const filteredChats = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    const list = q
      ? savedChats.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.messages.some((m) => m.content.toLowerCase().includes(q))
        )
      : savedChats;
    return [...list].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.createdAt - a.createdAt);
  }, [savedChats, historyQuery]);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const isChatting = messages.length > 0 || loading;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      recognitionRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    onActiveChatChange?.(isChatting);
  }, [isChatting, onActiveChatChange]);

  useEffect(() => {
    if (messages.length > 0 || loading) {
      bottomRef.current?.scrollIntoView({ behavior: loading ? 'auto' : 'smooth', block: 'end' });
    }
  }, [messages.length, loading]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [input]);

  const handleOffsetChange = (next: number) => {
    setHijriOffset(next);
    saveHijriOffset(next);
    setAdjustDateOpen(false);
  };

  const persistConversation = (id: string, nextMessages: ChatTurn[]) => {
    const firstUser = nextMessages.find((m) => m.role === 'user')?.content || 'New Conversation';
    const shortTitle = firstUser.replace(/\s+/g, ' ').trim().slice(0, 64);
    setSavedChats((prev) => {
      const existing = prev.find((s) => s.id === id);
      const record: SavedChat = {
        id,
        title: existing?.title || shortTitle,
        createdAt: existing?.createdAt || Date.now(),
        messages: nextMessages,
      };
      const updated = [record, ...prev.filter((s) => s.id !== id)].slice(0, 30);
      saveChats(updated);
      return updated;
    });
  };

  const handleStopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const sendMessage = async (rawText?: string, isRetry = false, overrideHistory?: ChatTurn[]) => {
    const text = (rawText ?? input).trim();
    if (!text || loading) return;

    setError(null);
    setLastFailedText(null);
    setEditingIdx(null);
    if (!rawText) setInput('');
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingIdx(null);
    }

    const currentId = activeId || `chat-${Date.now()}`;
    if (!activeId) setActiveId(currentId);

    const baseHistory: ChatTurn[] = overrideHistory
      ? [...overrideHistory, { role: 'user', content: text }]
      : isRetry
        ? messages.filter((m, idx) => !(idx === messages.length - 1 && m.role === 'assistant' && !m.content))
        : [...messages, { role: 'user', content: text }];

    const controller = new AbortController();
    abortRef.current = controller;

    // Immediately show user message + live empty assistant slot
    setMessages([...baseHistory, { role: 'assistant', content: '' }]);
    setLoading(true);
    setMobileSidebarOpen(false);

    let accumulated = '';
    try {
      const res = await fetch('/api/youtube-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'chat',
          stream: true,
          responseMode,
          messages: baseHistory,
          dateInfo: {
            gregorian: today.gregorian,
            hijri: today.hijri,
          },
        }),
        signal: controller.signal,
      });

      const contentType = res.headers.get('content-type') || '';

      // Graceful fallback if upstream returned standard JSON error/response
      if (!res.ok || !contentType.includes('text/event-stream') || !res.body) {
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.text) {
          throw new Error(data.error || `Request failed (${res.status})`);
        }
        accumulated = data.text;
        const doneMsgs: ChatTurn[] = [...baseHistory, { role: 'assistant', content: accumulated }];
        setMessages(doneMsgs);
        persistConversation(currentId, doneMsgs);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let streamError: string | null = null;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) continue;
          const payloadStr = line.slice(5).trim();
          if (!payloadStr) continue;
          try {
            const payload = JSON.parse(payloadStr);
            if (payload.error) {
              streamError = payload.error;
            } else if (typeof payload.delta === 'string' && payload.delta.length > 0) {
              accumulated += payload.delta;
              const liveSnapshot = accumulated;
              setMessages([...baseHistory, { role: 'assistant', content: liveSnapshot }]);
            }
          } catch {
            // ignore incomplete chunk
          }
        }
      }

      if (streamError && !accumulated) {
        throw new Error(streamError);
      }

      if (accumulated.trim()) {
        const finalMessages: ChatTurn[] = [
          ...baseHistory,
          { role: 'assistant', content: accumulated },
        ];
        setMessages(finalMessages);
        persistConversation(currentId, finalMessages);
      } else {
        setMessages(baseHistory);
        throw new Error('AI returned an empty reply. Please try again.');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        if (accumulated.trim()) {
          const partialMsgs: ChatTurn[] = [
            ...baseHistory,
            { role: 'assistant', content: accumulated },
          ];
          setMessages(partialMsgs);
          persistConversation(currentId, partialMsgs);
        } else {
          setMessages(baseHistory);
        }
        return;
      }
      if (!accumulated.trim()) {
        setMessages(baseHistory);
      }
      const msg =
        err instanceof Error ? err.message : 'Unable to reach Noor AI right now. Please try again.';
      setError(msg);
      setLastFailedText(text);
    } finally {
      abortRef.current = null;
      setLoading(false);
    }
  };

  // Pick up queries forwarded from SearchModal ("Ask Noor AI about ...")
  const sendMessageRef = useRef(sendMessage);
  sendMessageRef.current = sendMessage;

  useEffect(() => {
    try {
      const pending = sessionStorage.getItem('noor_pending_ai_prompt');
      if (pending && pending.trim()) {
        sessionStorage.removeItem('noor_pending_ai_prompt');
        void sendMessageRef.current(pending.trim());
      }
    } catch {
      // ignore
    }

    const onAskEvent = (ev: Event) => {
      const custom = ev as CustomEvent<string>;
      const q = custom.detail?.trim();
      if (q) {
        try {
          sessionStorage.removeItem('noor_pending_ai_prompt');
        } catch {
          // ignore
        }
        void sendMessageRef.current(q);
      }
    };
    const onNewChatEvent = () => {
      setActiveId(null);
      setMessages([]);
      setInput('');
      setError(null);
      setLastFailedText(null);
      setMobileSidebarOpen(false);
    };
    window.addEventListener('noor:ask-ai', onAskEvent);
    window.addEventListener('noor:new-chat', onNewChatEvent);
    return () => {
      window.removeEventListener('noor:ask-ai', onAskEvent);
      window.removeEventListener('noor:new-chat', onNewChatEvent);
    };
  }, []);

  const handleNewChat = () => {
    setActiveId(null);
    setMessages([]);
    setInput('');
    setError(null);
    setLastFailedText(null);
    setMobileSidebarOpen(false);
    window.setTimeout(() => textareaRef.current?.focus(), 60);
  };

  const handleOpenSaved = (chat: SavedChat) => {
    setActiveId(chat.id);
    setMessages(chat.messages);
    setError(null);
    setLastFailedText(null);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTogglePin = (id: string) => {
    setSavedChats((prev) => {
      const next = prev.map((s) => (s.id === id ? { ...s, pinned: !s.pinned } : s));
      saveChats(next);
      return next;
    });
  };

  const handleDeleteSaved = (id: string) => {
    setSavedChats((prev) => {
      const next = prev.filter((s) => s.id !== id);
      saveChats(next);
      return next;
    });
    if (activeId === id) {
      handleNewChat();
    }
  };

  const handleRegenerateLast = () => {
    if (loading || messages.length === 0) return;
    const lastUserIdx = [...messages].map((m) => m.role).lastIndexOf('user');
    if (lastUserIdx < 0) return;
    const lastUserText = messages[lastUserIdx].content;
    const prior = messages.slice(0, lastUserIdx);
    void sendMessage(lastUserText, false, prior);
  };

  const handleSaveEdit = (idx: number) => {
    const trimmed = editingText.trim();
    if (!trimmed || loading) return;
    const prior = messages.slice(0, idx);
    void sendMessage(trimmed, false, prior);
  };

  const handleToggleSpeak = (text: string, idx: number) => {
    if (!ttsSupported) return;
    const synth = window.speechSynthesis;
    if (speakingIdx === idx) {
      synth.cancel();
      setSpeakingIdx(null);
      return;
    }
    synth.cancel();
    const cleanText = text
      .replace(/\[\[IMAGE:[^\]]+\]\]/g, '')
      .replace(/[#*_`>|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleanText) return;
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = detectUrduScript(cleanText) ? 'ur-PK' : 'en-US';
    utter.rate = 0.98;
    utter.onend = () => setSpeakingIdx(null);
    utter.onerror = () => setSpeakingIdx(null);
    setSpeakingIdx(idx);
    synth.speak(utter);
  };

  const handleToggleVoiceInput = () => {
    if (!speechSupported) {
      showToast('Voice typing is not supported in this browser');
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => any }).webkitSpeechRecognition;
    if (!SpeechRec) return;

    const recognition = new SpeechRec();
    recognition.lang = responseMode === 'urdu' ? 'ur-PK' : 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setInput((prev) => (prev.trim() ? `${prev.trim()} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => {
      setIsListening(false);
      showToast('Could not hear speech — please try again');
    };
    recognition.onend = () => {
      setIsListening(false);
    };
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const getWordStats = (text: string) => {
    const clean = text.replace(/\[\[IMAGE:[^\]]+\]\]/g, '').trim();
    const words = clean ? clean.split(/\s+/).length : 0;
    const mins = Math.max(1, Math.round(words / 200));
    return `${words} words · ${mins} min read`;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const handleCopy = (text: string, idx: number | 'all') => {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopiedIdx(idx);
        showToast('Copied to clipboard');
        window.setTimeout(() => setCopiedIdx(null), 1600);
      })
      .catch(() => {});
  };

  const handleDownloadTxt = (ext: 'txt' | 'md' = 'txt') => {
    const content = messages
      .map((m) =>
        ext === 'md'
          ? `## ${m.role === 'user' ? 'You' : 'Noor AI'}\n\n${m.content.replace(/\[\[IMAGE:[^\]]+\]\]\n?/g, '')}`
          : `${m.role === 'user' ? 'YOU' : 'NOOR AI'}:\n${m.content.replace(/\[\[IMAGE:[^\]]+\]\]\n?/g, '')}`
      )
      .join(ext === 'md' ? '\n\n---\n\n' : '\n\n────────────────────────\n\n');
    if (!content) return;
    const blob = new Blob([content], { type: ext === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `noor-conversation-${Date.now()}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Conversation downloaded (.${ext.toUpperCase()})`);
  };

  const hasAssistantReply = messages.some((m) => m.role === 'assistant');

  const renderSidebarContent = (onCloseMobile?: () => void) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 px-3.5 py-3.5 border-b border-[#E4EAE6] dark:border-[#1E2A26]">
        <button
          type="button"
          onClick={handleNewChat}
          className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#1D6A5F] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72] dark:hover:bg-[#339384]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>New Chat</span>
        </button>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#52625B] hover:bg-[#EBF0EC] cursor-pointer dark:text-[#9AA9A2] dark:hover:bg-[#1B2622]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-5">
        {/* Recent Conversations */}
        <div>
          <p className="px-2 pb-1.5 text-[11px] font-semibold text-[#687871] dark:text-[#8A9C95]">
            Conversations
          </p>
          {savedChats.length > 0 && (
            <div className="relative mb-2 px-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#7A8A83]" />
              <input
                type="search"
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
                placeholder="Search chats…"
                className="h-8 w-full rounded-lg border border-[#DDE5E0] bg-[#FFFFFF] pr-2.5 pl-8 text-xs text-[#1D2B25] placeholder:text-[#7A8A83] focus:border-[#1D6A5F] focus:outline-none dark:border-[#24322D] dark:bg-[#121B18] dark:text-[#E5ECE9]"
              />
            </div>
          )}
          {filteredChats.length === 0 ? (
            <p className="px-2 py-1 text-xs text-[#7B8B84] dark:text-[#7A8B84]">
              {savedChats.length === 0 ? 'Your saved chats will appear here.' : 'No matching conversations.'}
            </p>
          ) : (
            <div className="space-y-0.5">
              {filteredChats.map((chat) => {
                const isSelected = chat.id === activeId;
                return (
                  <div
                    key={chat.id}
                    className={`group flex items-center gap-0.5 rounded-lg px-2 py-1.5 transition-colors ${
                      isSelected
                        ? 'bg-[#E7F0EC] text-[#154F47] dark:bg-[#192823] dark:text-[#88D1C4]'
                        : 'text-[#2D3C36] hover:bg-[#EEF2EF] dark:text-[#CED9D4] dark:hover:bg-[#17211E]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenSaved(chat)}
                      className="flex min-w-0 flex-1 items-center gap-1.5 text-left text-[12.5px] font-medium cursor-pointer"
                    >
                      {chat.pinned && <Pin className="h-3 w-3 shrink-0 text-[#9A7D43] dark:text-[#E5C67E]" />}
                      <span className="truncate">{chat.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTogglePin(chat.id)}
                      aria-label={chat.pinned ? 'Unpin conversation' : 'Pin conversation'}
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded cursor-pointer ${
                        chat.pinned
                          ? 'text-[#9A7D43] hover:bg-[#F3ECE0] dark:text-[#E5C67E]'
                          : 'text-[#7A8A83] opacity-0 group-hover:opacity-80 hover:bg-[#E2E9E4] hover:opacity-100'
                      }`}
                    >
                      <Pin className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(chat.id)}
                      aria-label="Delete conversation"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[#7A8A83] opacity-0 group-hover:opacity-80 hover:bg-[#F5E7E7] hover:text-[#9C3535] hover:opacity-100 cursor-pointer dark:hover:bg-[#2E1B1B]"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Organized Library */}
        <div className="border-t border-[#E6ECE8] pt-4 space-y-4 dark:border-[#1E2A26]">
          <div>
            <p className="px-2 pb-1.5 text-[11px] font-semibold text-[#687871] dark:text-[#8A9C95]">
              Scripture &amp; Worship
            </p>
            <div className="space-y-0.5">
              {[
                { label: 'Quran (114 Surahs)', route: { page: 'quran' as const }, icon: BookOpen },
                { label: 'Hadith Collections', route: { page: 'hadith' as const }, icon: Compass },
                { label: 'Namaz Guide', route: { page: 'namaz' as const }, icon: Layers },
                { label: 'Masnoon Duas', route: { page: 'duas' as const }, icon: Heart },
                { label: 'Durood Shareef', route: { page: 'durood' as const }, icon: Sparkles },
                { label: '6 Kalmas', route: { page: 'kalmas' as const }, icon: ShieldCheck },
                { label: 'Digital Tasbeeh', route: { page: 'tasbeeh' as const }, icon: Repeat },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      navigate(item.route);
                      onCloseMobile?.();
                    }}
                    className="flex min-h-[34px] w-full items-center gap-2.5 rounded-lg px-2 text-left text-[12.5px] font-medium text-[#2F3E38] hover:bg-[#EEF2EF] cursor-pointer dark:text-[#CFDAD5] dark:hover:bg-[#17211E]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#1D6A5F] dark:text-[#6CC0B1]" strokeWidth={1.8} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="px-2 pb-1.5 text-[11px] font-semibold text-[#687871] dark:text-[#8A9C95]">
              Science &amp; Heritage
            </p>
            <div className="space-y-0.5">
              {[
                { label: 'Daily Articles', route: { page: 'articles' as const }, icon: FileText },
                { label: 'History & Prophets', route: { page: 'history' as const }, icon: Clock },
                { label: 'Learn Quran (A–Z)', route: { page: 'learn-quran' as const }, icon: GraduationCap },
                { label: 'Muslim Names (563)', route: { page: 'names' as const }, icon: Users },
                { label: 'Eids & Blessed Days', route: { page: 'eids' as const }, icon: CalendarHeart },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      navigate(item.route);
                      onCloseMobile?.();
                    }}
                    className="flex min-h-[34px] w-full items-center gap-2.5 rounded-lg px-2 text-left text-[12.5px] font-medium text-[#2F3E38] hover:bg-[#EEF2EF] cursor-pointer dark:text-[#CFDAD5] dark:hover:bg-[#17211E]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#1D6A5F] dark:text-[#6CC0B1]" strokeWidth={1.8} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="px-2 pb-1.5 text-[11px] font-semibold text-[#687871] dark:text-[#8A9C95]">
              Studio &amp; Saved
            </p>
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  navigate({ page: 'studio' });
                  onCloseMobile?.();
                }}
                className="flex min-h-[34px] w-full items-center gap-2.5 rounded-lg px-2 text-left text-[12.5px] font-medium text-[#2F3E38] hover:bg-[#EEF2EF] cursor-pointer dark:text-[#CFDAD5] dark:hover:bg-[#17211E]"
              >
                <Layers className="h-3.5 w-3.5 shrink-0 text-[#1D6A5F] dark:text-[#6CC0B1]" strokeWidth={1.8} />
                <span className="truncate">3D Ayat Studio</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate({ page: 'cinema', surahId: 1 });
                  onCloseMobile?.();
                }}
                className="flex min-h-[34px] w-full items-center gap-2.5 rounded-lg px-2 text-left text-[12.5px] font-medium text-[#2F3E38] hover:bg-[#EEF2EF] cursor-pointer dark:text-[#CFDAD5] dark:hover:bg-[#17211E]"
              >
                <Clapperboard className="h-3.5 w-3.5 shrink-0 text-[#9A7D43] dark:text-[#E5C67E]" strokeWidth={1.8} />
                <span className="truncate">Surah Video Mode</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate({ page: 'bookmarks' });
                  onCloseMobile?.();
                }}
                className="flex min-h-[34px] w-full items-center justify-between gap-2 rounded-lg px-2 text-left text-[12.5px] font-medium text-[#2F3E38] hover:bg-[#EEF2EF] cursor-pointer dark:text-[#CFDAD5] dark:hover:bg-[#17211E]"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Bookmark className="h-3.5 w-3.5 shrink-0 text-[#52625B] dark:text-[#9AA9A2]" strokeWidth={1.8} />
                  <span>Bookmarks</span>
                </span>
                <span className="text-[11px] text-[#6E7F78] tabular-nums">{bookmarks.length}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate({ page: 'offline' });
                  onCloseMobile?.();
                }}
                className="flex min-h-[34px] w-full items-center justify-between gap-2 rounded-lg px-2 text-left text-[12.5px] font-medium text-[#2F3E38] hover:bg-[#EEF2EF] cursor-pointer dark:text-[#CFDAD5] dark:hover:bg-[#17211E]"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#52625B] dark:text-[#9AA9A2]" strokeWidth={1.8} />
                  <span>Offline Library</span>
                </span>
                <span className="text-[11px] text-[#6E7F78] tabular-nums">{offlineSurahIds.length + 6}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderComposer = (placeholder: string, isHero = false) => (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void sendMessage();
      }}
      className={`flex flex-col gap-1.5 rounded-2xl border bg-[#FFFFFF] transition-colors focus-within:border-[#1D6A5F] dark:bg-[#131C19] dark:focus-within:border-[#55A99B] ${
        isHero
          ? 'border-[#D4DFD8] p-2.5 shadow-[0_14px_38px_-22px_rgba(19,60,51,0.34)] dark:border-[#263630] dark:shadow-[0_14px_40px_-20px_rgba(0,0,0,0.65)]'
          : 'border-[#CED9D2] p-2 shadow-sm dark:border-[#283832]'
      }`}
    >
      <textarea
        ref={textareaRef}
        rows={isHero ? 2 : 1}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={isListening ? 'Listening… speak your question' : placeholder}
        className="max-h-[180px] min-h-[40px] w-full resize-none bg-transparent px-2.5 py-1.5 text-[15px] leading-snug text-[#17211D] placeholder:text-[#7A8A83] focus:outline-none dark:text-[#ECF2EE] dark:placeholder:text-[#7B8E87]"
      />
      <div className="flex items-center justify-between gap-2 px-1">
        {/* Clean Response Mode Switcher */}
        <div
          role="group"
          aria-label="Response mode"
          className="flex flex-wrap items-center gap-1"
        >
          {RESPONSE_MODES.map((m) => {
            const active = responseMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                title={m.hint}
                onClick={() => setResponseMode(m.id)}
                className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#E5F0EC] text-[#155249] dark:bg-[#1A2D27] dark:text-[#78CBB9]'
                    : 'text-[#62736B] hover:bg-[#F0F3F0] hover:text-[#17211D] dark:text-[#8E9F98] dark:hover:bg-[#1B2622]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {speechSupported && !loading && (
            <button
              type="button"
              onClick={handleToggleVoiceInput}
              aria-label={isListening ? 'Stop voice input' : 'Voice input'}
              title={isListening ? 'Stop listening' : 'Speak your question'}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                isListening
                  ? 'bg-[#9F3A3A] text-white animate-pulse'
                  : 'text-[#52625B] hover:bg-[#EEF2EF] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:bg-[#1C2723]'
              }`}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
          )}
          {loading ? (
            <button
              type="button"
              onClick={handleStopStreaming}
              aria-label="Stop generating"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#17211D] text-white transition-colors hover:bg-[#2A3934] cursor-pointer dark:bg-[#EAF0EC] dark:text-[#111916]"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1D6A5F] text-white transition-colors hover:bg-[#155249] disabled:opacity-35 cursor-pointer dark:bg-[#2A7F72] dark:hover:bg-[#349284]"
            >
              <ArrowUp className="h-4.5 w-4.5" />
            </button>
          )}
        </div>
      </div>
    </form>
  );

  return (
    <div
      className={`flex w-full bg-[#FAF9F6] dark:bg-[#0D1311] ${
        isChatting || variant === 'chat' ? 'min-h-[calc(100dvh-64px)]' : 'min-h-[calc(100dvh-64px)]'
      }`}
    >
      {/* Desktop Collapsible Sidebar */}
      <aside
        aria-label="Conversations and library"
        className={`hidden shrink-0 border-r border-[#E4EAE6] bg-[#F3F4F0] transition-all duration-200 lg:block dark:border-[#1E2A26] dark:bg-[#0A0F0E] ${
          sidebarOpen ? 'w-[268px]' : 'w-0 overflow-hidden border-r-0'
        }`}
      >
        <div className="sticky top-16 h-[calc(100dvh-64px)] w-[268px]">
          {renderSidebarContent()}
        </div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileSidebarOpen(false)}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          />
          <div className="absolute inset-y-0 left-0 w-[285px] max-w-[85vw] border-r border-[#E4EAE6] bg-[#F3F4F0] shadow-2xl dark:border-[#1E2A26] dark:bg-[#0A0F0E]">
            {renderSidebarContent(() => setMobileSidebarOpen(false))}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Quiet Contextual Workspace Bar */}
        <div className="flex h-11 items-center justify-between gap-2 border-b border-[#E7ECE8]/75 bg-[#FAF9F6]/92 px-3 backdrop-blur-md sm:px-5 lg:sticky lg:top-16 lg:z-20 dark:border-[#1B2622] dark:bg-[#0D1311]/92">
          <div className="flex min-w-0 items-center gap-2">
            {/* Sidebar toggle (Desktop) */}
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Open sidebar'}
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#52625B] hover:bg-[#ECEFEA] hover:text-[#17211D] lg:inline-flex cursor-pointer dark:text-[#9AA9A2] dark:hover:bg-[#192320] dark:hover:text-[#EAF0EC]"
            >
              {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeft className="h-4 w-4" />}
            </button>
            {/* Sidebar toggle (Mobile) */}
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open chat history and topics"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[#52625B] hover:bg-[#ECEFEA] lg:hidden cursor-pointer dark:text-[#9AA9A2] dark:hover:bg-[#192320]"
            >
              <PanelLeft className="h-4 w-4" />
              <span className="whitespace-nowrap">History</span>
            </button>

            <span className="hidden text-xs text-[#6B7A73] sm:inline dark:text-[#8E9F98]">
              {isChatting ? 'Conversation' : 'Islamic & Science Assistant'}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {isChatting && hasAssistantReply && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const all = messages
                      .filter((m) => m.role === 'assistant')
                      .map((m) => m.content.replace(/\[\[IMAGE:[^\]]+\]\]\n?/g, ''))
                      .join('\n\n---\n\n');
                    handleCopy(all, 'all');
                  }}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#46564F] hover:bg-[#ECEFEA] whitespace-nowrap cursor-pointer dark:text-[#B8C6C0] dark:hover:bg-[#192320]"
                >
                  {copiedIdx === 'all' ? (
                    <Check className="h-3.5 w-3.5 text-[#1D6A5F]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden sm:inline">Copy All</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadTxt('md')}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#46564F] hover:bg-[#ECEFEA] whitespace-nowrap cursor-pointer dark:text-[#B8C6C0] dark:hover:bg-[#192320]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Save .MD</span>
                </button>
              </>
            )}
            {isChatting && (
              <button
                type="button"
                onClick={handleNewChat}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D7E0DA] bg-[#FFFFFF] px-2.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F4F1] whitespace-nowrap cursor-pointer dark:border-[#24322D] dark:bg-[#141D1A] dark:text-[#EAF0EC]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>New</span>
              </button>
            )}
            {!isChatting && lastRead && (
              <button
                type="button"
                onClick={() => navigate({ page: 'surah', surahId: lastRead.surahId })}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#1D6A5F] hover:bg-[#EBF2EE] whitespace-nowrap cursor-pointer dark:text-[#6CC0B1] dark:hover:bg-[#172520]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span className="tabular-nums">
                  {lastRead.surahName} {lastRead.surahId}:{lastRead.ayahNumber}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* === STATE A: ACTIVE CONVERSATION === */}
        {isChatting ? (
          <div className="flex flex-1 flex-col">
            <main className="mx-auto w-full max-w-[740px] flex-1 px-4 pt-6 pb-20 md:pb-8 sm:px-6">
              <div className="space-y-8">
                {messages.map((msg, i) => {
                  const isLastMessage = i === messages.length - 1;
                  if (msg.role === 'user') {
                    if (editingIdx === i) {
                      return (
                        <div key={i} className="flex flex-col gap-2 rounded-2xl border border-[#1D6A5F]/40 bg-[#FFFFFF] p-3 dark:bg-[#131C19]">
                          <textarea
                            rows={2}
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            className="w-full resize-none bg-transparent text-[15px] leading-relaxed text-[#17211D] focus:outline-none dark:text-[#EAF0EC]"
                            autoFocus
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingIdx(null)}
                              className="h-8 rounded-lg px-3 text-xs font-medium text-[#52625B] hover:bg-[#EEF2EF] cursor-pointer dark:text-[#9AA9A2]"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(i)}
                              disabled={!editingText.trim()}
                              className="h-8 rounded-lg bg-[#1D6A5F] px-3 text-xs font-medium text-white hover:bg-[#155249] disabled:opacity-40 cursor-pointer"
                            >
                              Save &amp; Send
                            </button>
                          </div>
                        </div>
                      );
                    }
                    return (
                      <div key={i} className="group flex flex-col items-end gap-1">
                        <div
                          dir={detectUrduScript(msg.content) ? 'rtl' : 'ltr'}
                          className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#1D6A5F] px-4 py-3 text-[15px] leading-relaxed text-white whitespace-pre-wrap break-words dark:bg-[#235D53]"
                        >
                          {msg.content}
                        </div>
                        {!loading && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingIdx(i);
                              setEditingText(msg.content);
                            }}
                            aria-label="Edit message"
                            className="inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] font-medium text-[#6C7D76] opacity-70 transition-opacity hover:bg-[#EDF1EE] hover:text-[#17211D] hover:opacity-100 cursor-pointer md:opacity-0 md:group-hover:opacity-100 dark:text-[#8E9F98] dark:hover:bg-[#1A2420]"
                          >
                            <Pencil className="h-3 w-3" />
                            <span>Edit</span>
                          </button>
                        )}
                      </div>
                    );
                  }

                  const cleanForAction = msg.content.replace(/\[\[IMAGE:[^\]]+\]\]\n?/g, '');
                  return (
                    <article key={i} className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-wordmark text-lg font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                          Noor
                        </span>
                        {msg.content && !(loading && isLastMessage) && (
                          <span className="text-[11px] text-[#7A8A83] tabular-nums dark:text-[#7E9089]">
                            {getWordStats(msg.content)}
                          </span>
                        )}
                      </div>
                      {msg.content ? (
                        <RichMessageContent content={msg.content} />
                      ) : (
                        <div className="flex items-center gap-2 py-1 text-sm text-[#5A6A63] dark:text-[#9AA9A2]">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1D6A5F] dark:text-[#6CC0B1]" />
                          <span>Thinking…</span>
                        </div>
                      )}
                      {msg.content && !(loading && isLastMessage) && (
                        <div className="flex flex-wrap items-center gap-1 pt-1">
                          <button
                            type="button"
                            onClick={() => handleCopy(cleanForAction, i)}
                            className="inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11.5px] font-medium text-[#5A6A63] hover:bg-[#ECF0ED] hover:text-[#17211D] cursor-pointer dark:text-[#96A7A0] dark:hover:bg-[#192320] dark:hover:text-[#EAF0EC]"
                          >
                            {copiedIdx === i ? (
                              <Check className="h-3.5 w-3.5 text-[#1D6A5F]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                            <span>{copiedIdx === i ? 'Copied' : 'Copy'}</span>
                          </button>
                          {ttsSupported && (
                            <button
                              type="button"
                              onClick={() => handleToggleSpeak(cleanForAction, i)}
                              className="inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11.5px] font-medium text-[#5A6A63] hover:bg-[#ECF0ED] hover:text-[#17211D] cursor-pointer dark:text-[#96A7A0] dark:hover:bg-[#192320] dark:hover:text-[#EAF0EC]"
                            >
                              {speakingIdx === i ? (
                                <VolumeX className="h-3.5 w-3.5 text-[#1D6A5F]" />
                              ) : (
                                <Volume2 className="h-3.5 w-3.5" />
                              )}
                              <span>{speakingIdx === i ? 'Stop' : 'Listen'}</span>
                            </button>
                          )}
                          {isLastMessage && (
                            <button
                              type="button"
                              onClick={handleRegenerateLast}
                              className="inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11.5px] font-medium text-[#5A6A63] hover:bg-[#ECF0ED] hover:text-[#17211D] cursor-pointer dark:text-[#96A7A0] dark:hover:bg-[#192320] dark:hover:text-[#EAF0EC]"
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                              <span>Regenerate</span>
                            </button>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}

                {error && (
                  <div
                    role="alert"
                    className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-[#C66B6B]/40 bg-[#FDF2F2] p-4 text-xs leading-relaxed text-[#7F2323] dark:border-[#C66B6B]/30 dark:bg-[#2B1717] dark:text-[#F0B4B4]"
                  >
                    <div className="flex min-w-0 items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span className="break-words">{error}</span>
                    </div>
                    {lastFailedText && (
                      <button
                        type="button"
                        onClick={() => void sendMessage(lastFailedText, true)}
                        className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[#9F3A3A] px-3 text-xs font-medium text-white cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Retry</span>
                      </button>
                    )}
                  </div>
                )}

                {!loading && hasAssistantReply && (
                  <div className="border-t border-[#E4EAE6] pt-4 dark:border-[#1E2A26]">
                    <p className="mb-2.5 text-xs font-medium text-[#687871] dark:text-[#8E9F98]">
                      Continue exploring
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {FOLLOW_UP_CHIPS.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => void sendMessage(chip)}
                          className="rounded-lg border border-[#D8E2DC] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#2A3B34] transition-colors hover:border-[#1D6A5F]/50 hover:text-[#1D6A5F] cursor-pointer dark:border-[#24322D] dark:bg-[#131C19] dark:text-[#CFDAD5] dark:hover:border-[#55A99B]/50"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            </main>

            {/* Single Sticky Bottom Composer */}
            <div className="sticky bottom-14 z-20 border-t border-[#E4EAE6]/80 bg-[#FAF9F6]/95 px-3 pt-2.5 pb-2 md:bottom-0 md:pb-safe backdrop-blur-md sm:px-6 dark:border-[#1B2622] dark:bg-[#0D1311]/95">
              <div className="mx-auto max-w-[740px]">
                {renderComposer('Ask a follow-up question in English, Urdu, or Roman Urdu…')}
                <p className="mt-1.5 mb-1 text-center text-[11px] text-[#6B7A73] dark:text-[#7F918A]">
                  Verify exact Quran and Hadith citations against authenticated sources.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* === STATE B: SERENE PLATFORM WELCOME & ORGANIZED TOPICS === */
          <main className="mx-auto w-full max-w-[1040px] flex-1 px-4 pt-8 pb-16 sm:px-6 sm:pt-12">
            {/* Hero Conversational Focal Point */}
            <section className="mx-auto max-w-[720px] text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#64746D] dark:text-[#96A7A0]">
                <CalendarDays className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#65BBA9]" strokeWidth={1.7} />
                <span>{today.gregorian}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#1D6A5F] dark:text-[#65BBA9]">{today.hijri}</span>
                <button
                  type="button"
                  onClick={() => setAdjustDateOpen((v) => !v)}
                  className="underline decoration-dotted underline-offset-2 hover:text-[#17211D] cursor-pointer dark:hover:text-[#EAF0EC]"
                >
                  Adjust
                </button>
              </div>

              {adjustDateOpen && (
                <div className="mt-2.5 inline-flex items-center gap-1 rounded-lg border border-[#DCE4DE] bg-[#FFFFFF] p-1 text-[11px] dark:border-[#24322D] dark:bg-[#131C19]">
                  {([-1, 0, 1] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleOffsetChange(val)}
                      className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                        hijriOffset === val
                          ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                          : 'text-[#394A43] hover:bg-[#F0F4F1] dark:text-[#C5D2CC] dark:hover:bg-[#1C2824]'
                      }`}
                    >
                      {val === -1 ? '−1 Day' : val === 0 ? 'Umm al-Qura' : '+1 Day'}
                    </button>
                  ))}
                </div>
              )}

              <h1 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.3rem)] font-semibold leading-[1.1] tracking-tight text-[#14201B] text-balance dark:text-[#F0F5F2]">
                Islam &amp; Science, explained clearly
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                Ask any question about the Quran, human psychology, neuroscience, history, or daily life — with illustrated editorial answers in English, Urdu, or Roman Urdu.
              </p>

              {/* Single Centered ChatGPT-Style Composer */}
              <div className="mt-7 text-left">
                {renderComposer(
                  'Ask anything — e.g. how habits affect dopamine, iron in Surah Al-Hadid, or a video script…',
                  true
                )}
              </div>

              {/* Clean Segmented Topic Switcher + 3 Prompt Cards */}
              <div className="mt-6">
                <div
                  role="tablist"
                  aria-label="Conversation topics"
                  className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl bg-[#EEF1EC] p-1 dark:bg-[#141E1B]"
                >
                  {TOPIC_GROUPS.map((group) => {
                    const active = group.id === activeTopicId;
                    return (
                      <button
                        key={group.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setActiveTopicId(group.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#FFFFFF] text-[#14201B] shadow-xs dark:bg-[#22302B] dark:text-[#F0F5F2]'
                            : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
                        }`}
                      >
                        {group.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 grid gap-3 text-left sm:grid-cols-3">
                  {activeTopic.prompts.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => void sendMessage(item.prompt)}
                      className="group flex flex-col justify-between rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] p-4 transition-colors hover:border-[#1D6A5F]/45 hover:bg-[#F6FAF7] cursor-pointer dark:border-[#22302B] dark:bg-[#121A17] dark:hover:border-[#55A99B]/45 dark:hover:bg-[#17221E]"
                    >
                      <div>
                        <p className="text-[13.5px] font-semibold leading-snug text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#74C5B6]">
                          {item.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5C6D66] dark:text-[#93A59E]">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#1D6A5F] dark:text-[#6CC0B1]">
                        <span>Ask Noor</span>
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Only show the curated library sections on Home (not duplicated on focused /youtube-ai) */}
            {variant === 'home' && (
              <>
                {/* Section 1: Organized Islamic & Science Library */}
                <section className="mt-16 border-t border-[#E3E8E4] pt-12 dark:border-[#1E2A26]">
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <h2 className="font-display text-2xl font-semibold tracking-tight text-[#14201B] sm:text-3xl dark:text-[#F0F5F2]">
                        Explore the Library
                      </h2>
                      <p className="mt-1 text-sm text-[#5A6A63] dark:text-[#96A7A0]">
                        Every resource preserved and organized in one calm place.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
                    {EXPLORE_LIBRARY.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => navigate(item.route)}
                          className="group flex items-start gap-3 rounded-xl border border-[#E3E8E4] bg-[#FFFFFF] p-3.5 text-left transition-colors hover:border-[#1D6A5F]/45 hover:bg-[#F5F9F6] cursor-pointer dark:border-[#202D28] dark:bg-[#121A17] dark:hover:border-[#55A99B]/45 dark:hover:bg-[#17221E]"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF4F1] text-[#1D6A5F] dark:bg-[#1A2924] dark:text-[#70C4B5]">
                            <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-[13.5px] font-semibold text-[#17211D] group-hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:group-hover:text-[#74C5B6]">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block truncate text-[11.5px] text-[#60716A] dark:text-[#8E9F98]">
                              {item.sub}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Section 2: Featured Daily Essay + Daily 3D Islamic Picture */}
                <section className="mt-16 border-t border-[#E3E8E4] pt-12 dark:border-[#1E2A26]">
                  <div className="grid items-start gap-8 lg:grid-cols-12">
                    {/* Left: Today's Bilingual Essay */}
                    <article className="flex flex-col justify-between rounded-2xl border border-[#DFE6E1] bg-[#FFFFFF] p-6 lg:col-span-6 dark:border-[#22302B] dark:bg-[#121A17]">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#5E6F68] dark:text-[#93A59E]">
                          <span>
                            {todayArticle.category} · {todayArticle.en.readTime}
                          </span>
                          <span dir="rtl" className="font-urdu text-sm text-[#1D6A5F] dark:text-[#6CC0B1]">
                            {todayArticle.categoryUr}
                          </span>
                        </div>
                        <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#14201B] text-balance sm:text-[1.75rem] dark:text-[#F0F5F2]">
                          {todayArticle.en.title}
                        </h2>
                        <p
                          dir="rtl"
                          className="mt-2 font-urdu text-lg leading-[1.95] text-[#283B34] dark:text-[#CFE0D9]"
                        >
                          {todayArticle.ur.title}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                          {todayArticle.en.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            navigate({ page: 'article-detail', slug: todayArticle.slug, lang: 'en' })
                          }
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 text-xs font-semibold text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
                        >
                          <span>Read Essay</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            navigate({ page: 'article-detail', slug: todayArticle.slug, lang: 'ur' })
                          }
                          className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D4DFD8] px-4 font-urdu text-sm font-medium text-[#1D6A5F] hover:bg-[#F1F6F3] cursor-pointer dark:border-[#2B3B35] dark:text-[#7AC6B9] dark:hover:bg-[#182621]"
                        >
                          اردو میں پڑھیں
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'articles' })}
                          className="inline-flex min-h-[40px] items-center px-2 text-xs font-medium text-[#52625B] hover:text-[#17211D] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]"
                        >
                          All {ARTICLES_DATA.length} Articles
                        </button>
                      </div>
                    </article>

                    {/* Right: Daily 3D Islamic Picture */}
                    <div className="lg:col-span-6">
                      <DailyIslamicCard hijriDate={today.hijri} placement="hero" />
                    </div>
                  </div>
                </section>

                {/* Section 3: Quiet Surah Video Mode Feature Strip */}
                <section className="mt-14 rounded-2xl border border-[#243B34]/20 bg-[#11241E] p-6 text-[#F2EDE1] sm:p-7 dark:border-[#D4B36A]/20">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="max-w-xl">
                      <p className="text-xs font-medium text-[#E5C67E]">
                        Creator Studio · 16:9 &amp; 9:16
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-white text-balance">
                        Surah Video Mode
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#CBDAD4]">
                        Auto-changing Islamic scenes, gentle animation, synced Arabic, Urdu &amp; English subtitles, and one-tap video download.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'cinema', surahId: 1 })}
                      className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#E5C67E] px-5 text-xs font-semibold text-[#13221D] hover:bg-[#F0D594] whitespace-nowrap cursor-pointer"
                    >
                      <Clapperboard className="h-4 w-4" />
                      <span>Open Video Mode</span>
                    </button>
                  </div>
                </section>
              </>
            )}
          </main>
        )}
      </div>
    </div>
  );
};
