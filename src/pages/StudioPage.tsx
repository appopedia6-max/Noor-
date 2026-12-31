import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  Frame,
  Image as ImageIcon,
  Layers,
  Lock,
  RotateCcw,
  Save,
  Share2,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Stamp,
  Type,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ARABIC_FONTS,
  DEFAULT_STUDIO_CONFIG,
  ENGLISH_FONTS,
  ISLAMIC_QUOTE_PRESETS,
  SOCIAL_PRESETS,
  STAMP_OPTIONS,
  STUDIO_BACKGROUNDS,
  URDU_FONTS,
  type FrameStyle,
  type GlassPanelStyle,
  type LightBeamStyle,
  type OverlayStyle,
  type ParticleStyle,
  type PatternStyle,
  type StampId,
  type StampPosition,
  type StudioConfig,
  type TextMaterial,
} from '../data/studioData';
import { renderStudioCanvas } from '../lib/studioRenderer';
import { checkIslamicSafety, sanitizePlainText } from '../lib/studioSafety';

type StudioTab = 'content' | 'background' | 'fonts' | 'depth3d' | 'stamps' | 'effects';

const SAVED_KEY = 'noor-studio-saved-config-v1';

const TABS: { id: StudioTab; label: string; icon: React.FC<{ className?: string; strokeWidth?: number }> }[] = [
  { id: 'content', label: 'Size & Text', icon: SlidersHorizontal },
  { id: 'background', label: 'Background', icon: ImageIcon },
  { id: 'fonts', label: 'Fonts', icon: Type },
  { id: 'depth3d', label: '3D & Light', icon: Sparkles },
  { id: 'stamps', label: 'Chap & Frame', icon: Stamp },
  { id: 'effects', label: 'Effects & Save', icon: Layers },
];

const COLOR_SWATCHES = [
  '#F3D999',
  '#FFFFFF',
  '#E5C67E',
  '#D4AF37',
  '#55A99B',
  '#1D6A5F',
  '#17211D',
  '#3A280A',
  '#4A1525',
  '#0E2A47',
  '#C98A7A',
  '#9AA9A2',
];

const MATERIAL_OPTIONS: { id: TextMaterial; label: string }[] = [
  { id: 'gold-24k', label: '24K Gold' },
  { id: 'rose-gold', label: 'Rose Gold' },
  { id: 'silver-chrome', label: 'Silver' },
  { id: 'emerald-jade', label: 'Emerald' },
  { id: 'pearl-ivory', label: 'Pearl' },
  { id: 'bronze-copper', label: 'Bronze' },
  { id: 'solid', label: 'Solid Color' },
];

const FRAME_OPTIONS: { id: FrameStyle; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'single', label: 'Single Line' },
  { id: 'double', label: 'Double Royal' },
  { id: 'arch', label: 'Islamic Arch' },
  { id: 'corners', label: 'Corner Star' },
  { id: 'dotted', label: 'Dotted Gold' },
  { id: 'gallery-mat', label: 'Gallery Mat' },
];

const STAMP_POSITIONS: { id: StampPosition; label: string }[] = [
  { id: 'top-center', label: 'Top Center' },
  { id: 'top-left', label: 'Top Left' },
  { id: 'top-right', label: 'Top Right' },
  { id: 'bottom-center', label: 'Bottom Center' },
  { id: 'bottom-left', label: 'Bottom Left' },
  { id: 'bottom-right', label: 'Bottom Right' },
  { id: 'behind-text', label: 'Behind Text' },
];

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}

const SliderRow: React.FC<SliderRowProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}) => (
  <label className="block space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <span className="font-medium text-[#17211D] dark:text-[#EAF0EC]">{label}</span>
      <span className="tabular-nums text-[#52625B] dark:text-[#9AA9A2]">
        {value}
        {unit}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DCE4DF] accent-[#1D6A5F] dark:bg-[#2A3833] dark:accent-[#55A99B]"
    />
  </label>
);

interface ToggleRowProps {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ label, checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className="flex min-h-[42px] w-full items-center justify-between rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 py-2 text-xs font-medium text-[#17211D] transition-colors hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC] dark:hover:bg-[#1F2C28]"
  >
    <span>{label}</span>
    <span
      className={`inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
        checked ? 'bg-[#1D6A5F] dark:bg-[#55A99B]' : 'bg-[#C8D1CC] dark:bg-[#33423D]'
      }`}
    >
      <span
        className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-4' : 'translate-x-0'
        }`}
      />
    </span>
  </button>
);

interface ColorRowProps {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}

const ColorRow: React.FC<ColorRowProps> = ({ label, value, onChange }) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <span className="font-medium text-[#17211D] dark:text-[#EAF0EC]">{label}</span>
      <span className="font-mono text-[11px] uppercase text-[#52625B] dark:text-[#9AA9A2]">{value}</span>
    </div>
    <div className="flex flex-wrap items-center gap-1.5">
      {COLOR_SWATCHES.map((hex) => (
        <button
          key={hex}
          type="button"
          aria-label={`${label} ${hex}`}
          onClick={() => onChange(hex)}
          className={`h-6 w-6 rounded-md border transition-transform cursor-pointer ${
            value.toLowerCase() === hex.toLowerCase()
              ? 'scale-110 border-[#1D6A5F] ring-2 ring-[#1D6A5F]/40 dark:border-[#55A99B]'
              : 'border-black/15 dark:border-white/20'
          }`}
          style={{ backgroundColor: hex }}
        />
      ))}
      <input
        type="color"
        aria-label={`Custom ${label}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-6 w-8 cursor-pointer rounded border border-[#E0E6E2] bg-transparent p-0 dark:border-[#273430]"
      />
    </div>
  </div>
);

export const StudioPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [config, setConfig] = useState<StudioConfig>(() => {
    try {
      const saved = localStorage.getItem(SAVED_KEY);
      if (saved) {
        return { ...DEFAULT_STUDIO_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read failures
    }
    return DEFAULT_STUDIO_CONFIG;
  });
  const [activeTab, setActiveTab] = useState<StudioTab>('content');
  const [rendering, setRendering] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [copiedImg, setCopiedImg] = useState(false);
  const [hasSaved, setHasSaved] = useState(() => {
    try {
      return Boolean(localStorage.getItem(SAVED_KEY));
    } catch {
      return false;
    }
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activePreset = useMemo(
    () => SOCIAL_PRESETS.find((p) => p.id === config.presetId) ?? SOCIAL_PRESETS[0],
    [config.presetId]
  );

  const safety = useMemo(
    () =>
      checkIslamicSafety(
        config.arabicText,
        config.urduText,
        config.englishText,
        config.referenceText
      ),
    [config.arabicText, config.urduText, config.englishText, config.referenceText]
  );

  const update = <K extends keyof StudioConfig>(key: K, value: StudioConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const applyQuotePreset = (quoteId: string) => {
    const q = ISLAMIC_QUOTE_PRESETS.find((item) => item.id === quoteId);
    if (!q) return;
    setConfig((prev) => ({
      ...prev,
      quoteId: q.id,
      arabicText: q.arabic,
      urduText: q.urdu,
      englishText: q.english,
      referenceText: q.reference,
    }));
  };

  const applyBackground = (bgId: string) => {
    const bg = STUDIO_BACKGROUNDS.find((b) => b.id === bgId);
    if (!bg) return;
    setConfig((prev) => ({
      ...prev,
      backgroundId: bg.id,
      textMaterial:
        bg.recommendedText === 'gold'
          ? 'gold-24k'
          : bg.recommendedText === 'ivory'
          ? 'pearl-ivory'
          : 'emerald-jade',
      secondaryColor: bg.recommendedText === 'dark' ? '#17211D' : '#F3F6F3',
      frameColor: bg.recommendedText === 'dark' ? '#1D6A5F' : '#DEC07C',
      stampColor: bg.recommendedText === 'dark' ? '#1D6A5F' : '#E5C67E',
      extrusionColor: bg.recommendedText === 'dark' ? '#0C241E' : '#3A280A',
      glassPanel: bg.recommendedText === 'dark' ? 'ivory-linen' : 'dark-smoked',
    }));
  };

  const handleRandomizeStyle = () => {
    const bg = STUDIO_BACKGROUNDS[Math.floor(Math.random() * STUDIO_BACKGROUNDS.length)];
    const stamps: StampId[] = ['allah-seal', 'muhammad-seal', 'bismillah-crest', 'star-8', 'rub-el-hizb', 'crescent-star', 'rosette', 'wax-seal'];
    const frames: FrameStyle[] = ['double', 'arch', 'corners', 'single', 'dotted'];
    const beams: LightBeamStyle[] = ['top', 'left', 'right', 'halo', 'none'];
    const particles: ParticleStyle[] = ['gold-dust', 'stars', 'bokeh', 'crescents', 'none'];
    const patterns: PatternStyle[] = ['star-lattice', 'diamond', 'honeycomb', 'none'];
    const materials: TextMaterial[] =
      bg.recommendedText === 'dark'
        ? ['emerald-jade', 'bronze-copper', 'solid']
        : ['gold-24k', 'rose-gold', 'silver-chrome', 'pearl-ivory'];

    setConfig((prev) => ({
      ...prev,
      backgroundId: bg.id,
      textMaterial: materials[Math.floor(Math.random() * materials.length)],
      primaryColor: bg.recommendedText === 'dark' ? '#1D6A5F' : '#F3D999',
      secondaryColor: bg.recommendedText === 'dark' ? '#17211D' : '#F4F7F4',
      frameColor: bg.recommendedText === 'dark' ? '#1D6A5F' : '#E0C27A',
      stampColor: bg.recommendedText === 'dark' ? '#1D6A5F' : '#E5C67E',
      extrusionColor: bg.recommendedText === 'dark' ? '#0C2620' : '#3A280A',
      glassPanel: bg.recommendedText === 'dark' ? 'ivory-linen' : 'dark-smoked',
      stampId: stamps[Math.floor(Math.random() * stamps.length)],
      frameStyle: frames[Math.floor(Math.random() * frames.length)],
      lightBeam: beams[Math.floor(Math.random() * beams.length)],
      particleStyle: particles[Math.floor(Math.random() * particles.length)],
      patternStyle: patterns[Math.floor(Math.random() * patterns.length)],
      depth3D: 6 + Math.floor(Math.random() * 10),
      angle3D: 110 + Math.floor(Math.random() * 45),
    }));
    showToast('New royal 3D Islamic style applied');
  };

  const handleSavePreset = () => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(config));
      setHasSaved(true);
      showToast('Design saved locally on your device');
    } catch {
      showToast('Could not save preset locally');
    }
  };

  const handleLoadSaved = () => {
    try {
      const saved = localStorage.getItem(SAVED_KEY);
      if (saved) {
        setConfig({ ...DEFAULT_STUDIO_CONFIG, ...JSON.parse(saved) });
        showToast('Saved design restored');
      }
    } catch {
      showToast('Could not load saved design');
    }
  };

  const handleReset = () => {
    setConfig(DEFAULT_STUDIO_CONFIG);
    showToast('Studio reset to default');
  };

  // Re-render preview canvas whenever config changes (debounced gently via RAF + font ready)
  useEffect(() => {
    if (!safety.safe || !canvasRef.current) return;
    let cancelled = false;

    const timer = window.setTimeout(async () => {
      if (cancelled || !canvasRef.current) return;
      setRendering(true);
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
        if (!cancelled && canvasRef.current) {
          await renderStudioCanvas(canvasRef.current, config, 1);
        }
      } finally {
        if (!cancelled) setRendering(false);
      }
    }, 35);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [config, safety.safe]);

  const buildExportBlob = async (): Promise<Blob | null> => {
    if (!safety.safe) return null;
    const offscreen = document.createElement('canvas');
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    await renderStudioCanvas(offscreen, config, config.exportScale);
    const mime =
      config.exportFormat === 'jpeg'
        ? 'image/jpeg'
        : config.exportFormat === 'webp'
        ? 'image/webp'
        : 'image/png';
    return new Promise((resolve) => offscreen.toBlob((b) => resolve(b), mime, 0.94));
  };

  const handleDownload = async () => {
    if (!safety.safe) {
      showToast('Please remove blocked wording before downloading');
      return;
    }
    setExporting(true);
    try {
      const blob = await buildExportBlob();
      if (!blob) throw new Error('Export failed');
      const ext = config.exportFormat === 'jpeg' ? 'jpg' : config.exportFormat;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `noor-islamic-${config.presetId}-${Date.now()}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`Downloaded ${activePreset.width * config.exportScale}×${activePreset.height * config.exportScale} ${ext.toUpperCase()}`);
    } catch {
      showToast('Export failed — please try PNG format');
    } finally {
      setExporting(false);
    }
  };

  const handleShareImage = async () => {
    if (!safety.safe) return;
    setExporting(true);
    try {
      const blob = await buildExportBlob();
      if (!blob) throw new Error('Export failed');
      const ext = config.exportFormat === 'jpeg' ? 'jpg' : config.exportFormat;
      const file = new File([blob], `noor-${config.presetId}.${ext}`, { type: blob.type });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Noor 3D Islamic Art',
          text: `${config.englishText || config.arabicText} — Created on Noor (noor-phi-virid.vercel.app)`,
        });
      } else {
        await handleDownload();
      }
    } catch {
      // User cancelled share sheet
    } finally {
      setExporting(false);
    }
  };

  const handleCopyImage = async () => {
    if (!safety.safe) return;
    try {
      const offscreen = document.createElement('canvas');
      await renderStudioCanvas(offscreen, config, 1);
      const blob = await new Promise<Blob | null>((resolve) =>
        offscreen.toBlob((b) => resolve(b), 'image/png')
      );
      if (blob && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setCopiedImg(true);
        showToast('Image copied to clipboard');
        window.setTimeout(() => setCopiedImg(false), 1800);
      } else {
        showToast('Copy not supported here — use Download instead');
      }
    } catch {
      showToast('Copy failed — use Download instead');
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6 md:pt-8">
      {/* Top Intro Bar */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#E0E6E2] pb-5 dark:border-[#273430]">
        <div>
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#52625B] hover:text-[#1D6A5F] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#55A99B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#17211D] sm:text-4xl dark:text-[#EAF0EC]">
            3D Islamic Art Studio
          </h1>
          <p className="mt-1 text-sm text-[#52625B] dark:text-[#9AA9A2]">
            56 editing controls · Facebook, YouTube, Instagram &amp; WhatsApp HD sizes · Islamic stamps (Chap), fonts &amp; 3D depth
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D6A5F] dark:text-[#55A99B]">
            <ShieldCheck className="h-4 w-4" strokeWidth={1.8} />
            <span>Safety Shield Active · No Uploads</span>
          </span>
          <button
            type="button"
            onClick={handleRandomizeStyle}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC] dark:hover:bg-[#1F2C28]"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Random Style</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#52625B] hover:text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Live 3D Canvas Preview + Primary Export Bar */}
        <section className="space-y-4 lg:sticky lg:top-20 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#101815] p-3 sm:p-5 dark:border-[#273430]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#C7D2CD]">
              <span className="font-medium text-white">
                {activePreset.platform} · {activePreset.label}
              </span>
              <span className="tabular-nums">
                {activePreset.width * config.exportScale} × {activePreset.height * config.exportScale} px ({activePreset.ratioLabel})
              </span>
            </div>

            <div className="relative flex min-h-[240px] w-full items-center justify-center rounded-xl bg-[#0B110F] p-2 sm:min-h-[360px]">
              {!safety.safe ? (
                <div className="max-w-md space-y-3 rounded-xl border border-amber-500/40 bg-amber-950/50 p-6 text-center text-amber-100">
                  <AlertTriangle className="mx-auto h-8 w-8 text-amber-400" />
                  <h2 className="font-display text-xl font-semibold">Content Blocked by Safety Shield</h2>
                  <p className="text-xs leading-relaxed text-amber-100/90">
                    {safety.reasonEn}
                  </p>
                  <p dir="rtl" className="font-urdu text-sm leading-loose text-amber-200">
                    {safety.reasonUr}
                  </p>
                </div>
              ) : (
                <canvas
                  ref={canvasRef}
                  className="max-h-[62vh] w-auto max-w-full rounded-lg shadow-2xl"
                  style={{ opacity: rendering ? 0.92 : 1 }}
                />
              )}
            </div>
          </div>

          {/* Primary Action Strip */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={!safety.safe || exporting}
              onClick={handleDownload}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1D6A5F] px-5 text-sm font-medium text-white transition-colors hover:bg-[#155249] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer dark:bg-[#2A7F72] dark:hover:bg-[#349284]"
            >
              <Download className="h-4 w-4" />
              <span>
                {exporting
                  ? 'Creating Image...'
                  : `Download ${config.exportFormat.toUpperCase()} (${config.exportScale}x HD)`}
              </span>
            </button>

            <button
              type="button"
              disabled={!safety.safe || exporting}
              onClick={handleShareImage}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#17211D] hover:bg-[#F0F3F0] disabled:opacity-50 cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC] dark:hover:bg-[#1F2C28]"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>

            <button
              type="button"
              disabled={!safety.safe}
              onClick={handleCopyImage}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E0E6E2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#17211D] hover:bg-[#F0F3F0] disabled:opacity-50 cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC] dark:hover:bg-[#1F2C28]"
            >
              {copiedImg ? <Check className="h-4 w-4 text-[#1D6A5F]" /> : <Copy className="h-4 w-4" />}
              <span>{copiedImg ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </section>

        {/* Right: 56 Editing Controls Organized Into 6 Clean Tabs */}
        <section className="overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] lg:col-span-5 dark:border-[#273430] dark:bg-[#141C19]">
          {/* Tab Strip */}
          <div className="grid grid-cols-3 gap-1 border-b border-[#E0E6E2] bg-[#F3F6F4] p-1.5 sm:grid-cols-6 lg:grid-cols-3 dark:border-[#273430] dark:bg-[#101714]">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-sm dark:bg-[#1B2622] dark:text-[#55A99B]'
                      : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="max-h-[70vh] space-y-5 overflow-y-auto p-4 sm:p-5">
            {/* TAB 1: FORMAT & CONTENT */}
            {activeTab === 'content' && (
              <>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    1. Social Media Platform Size (12 Sizes)
                  </label>
                  <select
                    value={config.presetId}
                    onChange={(e) => update('presetId', e.target.value as StudioConfig['presetId'])}
                    className="min-h-[42px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    {SOCIAL_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.platform} — {p.label} ({p.width}×{p.height} · {p.ratioLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    2. Verified Islamic Quotes (18 Presets)
                  </label>
                  <select
                    value={config.quoteId}
                    onChange={(e) => applyQuotePreset(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    {ISLAMIC_QUOTE_PRESETS.map((q) => (
                      <option key={q.id} value={q.id}>
                        {q.category} · {q.label}
                      </option>
                    ))}
                  </select>
                </div>

                <ToggleRow
                  label="3. Verified Islamic Presets Only (Lock Custom Text)"
                  checked={config.strictPresetOnly}
                  onChange={(v) => update('strictPresetOnly', v)}
                />

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                      4. Main Arabic / Title Text
                    </label>
                    <button
                      type="button"
                      onClick={() => update('showArabic', !config.showArabic)}
                      className="text-xs text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#55A99B]"
                    >
                      {config.showArabic ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                  <textarea
                    dir="rtl"
                    rows={2}
                    disabled={config.strictPresetOnly}
                    value={config.arabicText}
                    onChange={(e) => update('arabicText', sanitizePlainText(e.target.value, 180))}
                    placeholder="بِسْمِ ٱللَّٰهِ"
                    className="w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 py-2 font-arabic text-xl text-[#17211D] disabled:opacity-60 dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                      5. Urdu Translation / Message
                    </label>
                    <button
                      type="button"
                      onClick={() => update('showUrdu', !config.showUrdu)}
                      className="text-xs text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#55A99B]"
                    >
                      {config.showUrdu ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                  <textarea
                    dir="rtl"
                    rows={2}
                    disabled={config.strictPresetOnly}
                    value={config.urduText}
                    onChange={(e) => update('urduText', sanitizePlainText(e.target.value, 220))}
                    className="w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 py-2 font-urdu text-base text-[#17211D] disabled:opacity-60 dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                      6. English Translation / Caption
                    </label>
                    <button
                      type="button"
                      onClick={() => update('showEnglish', !config.showEnglish)}
                      className="text-xs text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#55A99B]"
                    >
                      {config.showEnglish ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    disabled={config.strictPresetOnly}
                    value={config.englishText}
                    onChange={(e) => update('englishText', sanitizePlainText(e.target.value, 220))}
                    className="w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 py-2 text-sm text-[#17211D] disabled:opacity-60 dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                      7. Reference / Source Line
                    </label>
                    <button
                      type="button"
                      onClick={() => update('showReference', !config.showReference)}
                      className="text-xs text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#55A99B]"
                    >
                      {config.showReference ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                  <input
                    type="text"
                    disabled={config.strictPresetOnly}
                    value={config.referenceText}
                    onChange={(e) => update('referenceText', sanitizePlainText(e.target.value, 80))}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] disabled:opacity-60 dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  />
                </div>
              </>
            )}

            {/* TAB 2: BACKGROUND & MOOD */}
            {activeTab === 'background' && (
              <>
                <div className="rounded-lg border border-[#E0E6E2] bg-[#F3F6F4] p-3 text-xs text-[#52625B] dark:border-[#273430] dark:bg-[#192320] dark:text-[#9AA9A2]">
                  <div className="flex items-center gap-1.5 font-semibold text-[#1D6A5F] dark:text-[#55A99B]">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Islamic-Only Curated Backgrounds</span>
                  </div>
                  <p className="mt-1">
                    Custom photo uploads and external URLs are disabled to ensure only pure, respectful Islamic scenes are used.
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    8. Choose Scene or Royal Gradient (15 Backgrounds)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {STUDIO_BACKGROUNDS.map((bg) => {
                      const active = config.backgroundId === bg.id;
                      return (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => applyBackground(bg.id)}
                          className={`group overflow-hidden rounded-lg border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#1D6A5F] ring-2 ring-[#1D6A5F]/40 dark:border-[#55A99B]'
                              : 'border-[#E0E6E2] hover:border-[#9AA9A2] dark:border-[#273430]'
                          }`}
                        >
                          <div
                            className="h-14 w-full bg-cover bg-center"
                            style={
                              bg.kind === 'photo' && bg.imageSrc
                                ? { backgroundImage: `url(${bg.imageSrc})` }
                                : {
                                    backgroundImage: `linear-gradient(${bg.angle ?? 135}deg, ${(bg.gradient ?? ['#07120E', '#113026', '#1D4D40']).join(', ')})`,
                                  }
                            }
                          />
                          <div className="truncate bg-[#FFFFFF] px-1.5 py-1 text-[10px] font-medium text-[#17211D] dark:bg-[#192320] dark:text-[#EAF0EC]">
                            {bg.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <SliderRow label="9. Background Blur" value={config.bgBlur} min={0} max={20} unit="px" onChange={(v) => update('bgBlur', v)} />
                <SliderRow label="10. Brightness" value={config.bgBrightness} min={40} max={150} unit="%" onChange={(v) => update('bgBrightness', v)} />
                <SliderRow label="11. Contrast" value={config.bgContrast} min={60} max={160} unit="%" onChange={(v) => update('bgContrast', v)} />
                <SliderRow label="12. Saturation" value={config.bgSaturation} min={0} max={180} unit="%" onChange={(v) => update('bgSaturation', v)} />
                <SliderRow label="13. Background Zoom" value={config.bgZoom} min={100} max={160} unit="%" onChange={(v) => update('bgZoom', v)} />
                <SliderRow label="14. Pan Horizontal" value={config.bgPanX} min={-50} max={50} unit="%" onChange={(v) => update('bgPanX', v)} />
                <SliderRow label="15. Pan Vertical" value={config.bgPanY} min={-50} max={50} unit="%" onChange={(v) => update('bgPanY', v)} />
                <SliderRow label="16. Color Temperature (Cool ↔ Warm)" value={config.bgTemp} min={-40} max={40} onChange={(v) => update('bgTemp', v)} />
                <ToggleRow label="17. Flip Background Horizontally" checked={config.bgFlipX} onChange={(v) => update('bgFlipX', v)} />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    18. Contrast Overlay Style
                  </label>
                  <select
                    value={config.overlayStyle}
                    onChange={(e) => update('overlayStyle', e.target.value as OverlayStyle)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    <option value="vignette">Radial Vignette</option>
                    <option value="dark">Even Dark Scrim</option>
                    <option value="emerald">Emerald Tint Wash</option>
                    <option value="gold-dusk">Golden Dusk Gradient</option>
                    <option value="bottom-fade">Bottom Fade Scrim</option>
                  </select>
                </div>

                <SliderRow label="19. Overlay Opacity" value={config.scrimOpacity} min={0} max={85} unit="%" onChange={(v) => update('scrimOpacity', v)} />
                <ColorRow label="20. Overlay Tint Color" value={config.overlayTint} onChange={(v) => update('overlayTint', v)} />
              </>
            )}

            {/* TAB 3: TYPOGRAPHY & FONTS */}
            {activeTab === 'fonts' && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    21. Arabic Calligraphy Font
                  </label>
                  <select
                    value={config.arabicFont}
                    onChange={(e) => update('arabicFont', e.target.value)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    {ARABIC_FONTS.map((f) => (
                      <option key={f.label} value={f.value}>{f.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    22. Urdu Script Font
                  </label>
                  <select
                    value={config.urduFont}
                    onChange={(e) => update('urduFont', e.target.value)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    {URDU_FONTS.map((f) => (
                      <option key={f.label} value={f.value}>{f.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    23. English Font
                  </label>
                  <select
                    value={config.englishFont}
                    onChange={(e) => update('englishFont', e.target.value)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    {ENGLISH_FONTS.map((f) => (
                      <option key={f.label} value={f.value}>{f.label}</option>
                    ))}
                  </select>
                </div>

                <SliderRow label="24. Arabic Font Size" value={config.arabicSize} min={34} max={180} unit="px" onChange={(v) => update('arabicSize', v)} />
                <SliderRow label="25. Urdu Font Size" value={config.urduSize} min={18} max={96} unit="px" onChange={(v) => update('urduSize', v)} />
                <SliderRow label="26. English Font Size" value={config.englishSize} min={16} max={84} unit="px" onChange={(v) => update('englishSize', v)} />

                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    27. Text Alignment
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['left', 'center', 'right'] as const).map((align) => (
                      <button
                        key={align}
                        type="button"
                        onClick={() => update('textAlign', align)}
                        className={`min-h-[38px] rounded-lg border text-xs font-medium capitalize cursor-pointer ${
                          config.textAlign === align
                            ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white dark:border-[#55A99B] dark:bg-[#2A7F72]'
                            : 'border-[#E0E6E2] bg-[#F8F9F7] text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]'
                        }`}
                      >
                        {align}
                      </button>
                    ))}
                  </div>
                </div>

                <SliderRow label="28. Line Spacing" value={config.lineSpacing} min={1.0} max={2.3} step={0.05} unit="×" onChange={(v) => update('lineSpacing', v)} />
                <SliderRow label="29. Horizontal Offset (X)" value={config.textOffsetX} min={-30} max={30} unit="%" onChange={(v) => update('textOffsetX', v)} />
                <SliderRow label="30. Vertical Offset (Y)" value={config.textOffsetY} min={-30} max={30} unit="%" onChange={(v) => update('textOffsetY', v)} />
              </>
            )}

            {/* TAB 4: 3D DEPTH & LIGHTING */}
            {activeTab === 'depth3d' && (
              <>
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    31. 3D Surface Material Finish
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                    {MATERIAL_OPTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => update('textMaterial', m.id)}
                        className={`min-h-[36px] rounded-lg border px-2 text-xs font-medium cursor-pointer ${
                          config.textMaterial === m.id
                            ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white dark:border-[#55A99B] dark:bg-[#2A7F72]'
                            : 'border-[#E0E6E2] bg-[#F8F9F7] text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <SliderRow label="32. 3D Extrusion Depth" value={config.depth3D} min={0} max={24} unit=" layers" onChange={(v) => update('depth3D', v)} />
                <SliderRow label="33. 3D Extrusion Angle" value={config.angle3D} min={0} max={360} unit="°" onChange={(v) => update('angle3D', v)} />
                <ColorRow label="34. 3D Extrusion Side Color" value={config.extrusionColor} onChange={(v) => update('extrusionColor', v)} />
                <SliderRow label="35. 3D Perspective Tilt X" value={config.tiltX} min={-25} max={25} unit="°" onChange={(v) => update('tiltX', v)} />
                <SliderRow label="36. 3D Perspective Tilt Y" value={config.tiltY} min={-25} max={25} unit="°" onChange={(v) => update('tiltY', v)} />
                <ColorRow label="37. Primary Text Solid Color" value={config.primaryColor} onChange={(v) => update('primaryColor', v)} />
                <ColorRow label="38. Urdu / English Text Color" value={config.secondaryColor} onChange={(v) => update('secondaryColor', v)} />
                <SliderRow label="39. Outline / Stroke Width" value={config.strokeWidth} min={0} max={8} unit="px" onChange={(v) => update('strokeWidth', v)} />
                <ColorRow label="40. Outline Color" value={config.strokeColor} onChange={(v) => update('strokeColor', v)} />
                <SliderRow label="41. Drop Shadow Blur" value={config.shadowBlur} min={0} max={45} unit="px" onChange={(v) => update('shadowBlur', v)} />
                <SliderRow label="42. Soft Glow Intensity" value={config.glowIntensity} min={0} max={40} unit="px" onChange={(v) => update('glowIntensity', v)} />
                <ColorRow label="43. Glow Light Color" value={config.glowColor} onChange={(v) => update('glowColor', v)} />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    44. Volumetric Light Beam
                  </label>
                  <select
                    value={config.lightBeam}
                    onChange={(e) => update('lightBeam', e.target.value as LightBeamStyle)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    <option value="none">None</option>
                    <option value="top">Top Center Sunray</option>
                    <option value="left">Left Diagonal Light</option>
                    <option value="right">Right Diagonal Light</option>
                    <option value="halo">Behind-Text Halo Glow</option>
                  </select>
                </div>
              </>
            )}

            {/* TAB 5: STAMPS (CHAP) & FRAMES */}
            {activeTab === 'stamps' && (
              <>
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    <Stamp className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />
                    <span>45. Islamic Stamp / Chap Seal (14 Seals)</span>
                  </div>
                  <select
                    value={config.stampId}
                    onChange={(e) => update('stampId', e.target.value as StampId)}
                    className="min-h-[42px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    {STAMP_OPTIONS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label} {s.arabicLabel ? `(${s.arabicLabel})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    46. Stamp Position
                  </label>
                  <select
                    value={config.stampPosition}
                    onChange={(e) => update('stampPosition', e.target.value as StampPosition)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    {STAMP_POSITIONS.map((pos) => (
                      <option key={pos.id} value={pos.id}>{pos.label}</option>
                    ))}
                  </select>
                </div>

                <SliderRow label="47. Stamp Size" value={config.stampSize} min={40} max={220} unit="px" onChange={(v) => update('stampSize', v)} />
                <SliderRow label="48. Stamp Opacity" value={config.stampOpacity} min={15} max={100} unit="%" onChange={(v) => update('stampOpacity', v)} />
                <SliderRow label="49. Stamp Rotation" value={config.stampRotation} min={-45} max={45} unit="°" onChange={(v) => update('stampRotation', v)} />
                <ColorRow label="50. Stamp / Chap Color" value={config.stampColor} onChange={(v) => update('stampColor', v)} />

                <div className="border-t border-[#E0E6E2] pt-4 dark:border-[#273430]">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    <Frame className="h-3.5 w-3.5 text-[#1D6A5F] dark:text-[#55A99B]" />
                    <span>51. Border &amp; Islamic Frame Style</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {FRAME_OPTIONS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => update('frameStyle', f.id)}
                        className={`min-h-[36px] rounded-lg border px-2 text-xs font-medium cursor-pointer ${
                          config.frameStyle === f.id
                            ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white dark:border-[#55A99B] dark:bg-[#2A7F72]'
                            : 'border-[#E0E6E2] bg-[#F8F9F7] text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <SliderRow label="Frame Line Thickness" value={config.frameThickness} min={1} max={14} unit="px" onChange={(v) => update('frameThickness', v)} />
                <SliderRow label="Frame Margin Inset" value={config.frameInset} min={12} max={96} unit="px" onChange={(v) => update('frameInset', v)} />
                <SliderRow label="Frame Opacity" value={config.frameOpacity} min={15} max={100} unit="%" onChange={(v) => update('frameOpacity', v)} />
                <ColorRow label="Frame & Ornament Color" value={config.frameColor} onChange={(v) => update('frameColor', v)} />
              </>
            )}

            {/* TAB 6: EFFECTS & EXPORT */}
            {activeTab === 'effects' && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    52. Geometric Tile Pattern Overlay
                  </label>
                  <select
                    value={config.patternStyle}
                    onChange={(e) => update('patternStyle', e.target.value as PatternStyle)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    <option value="none">None</option>
                    <option value="star-lattice">8-Point Islamic Star Lattice</option>
                    <option value="honeycomb">Hexagonal Honeycomb</option>
                    <option value="diamond">Diamond Arabesque</option>
                    <option value="dots">Subtle Dot Grid</option>
                  </select>
                </div>
                <SliderRow label="Pattern Opacity" value={config.patternOpacity} min={0} max={40} unit="%" onChange={(v) => update('patternOpacity', v)} />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    53. Atmospheric Particles
                  </label>
                  <select
                    value={config.particleStyle}
                    onChange={(e) => update('particleStyle', e.target.value as ParticleStyle)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    <option value="none">None</option>
                    <option value="gold-dust">Floating Gold Dust</option>
                    <option value="stars">Soft Night Stars</option>
                    <option value="bokeh">Golden Bokeh Orbs</option>
                    <option value="crescents">Subtle Crescents</option>
                  </select>
                </div>
                <SliderRow label="Particle Density" value={config.particleDensity} min={0} max={80} onChange={(v) => update('particleDensity', v)} />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    54. Glass Calligraphy Card Panel
                  </label>
                  <select
                    value={config.glassPanel}
                    onChange={(e) => update('glassPanel', e.target.value as GlassPanelStyle)}
                    className="min-h-[40px] w-full rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-sm text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    <option value="none">No Card Panel</option>
                    <option value="dark-smoked">Dark Smoked Glass</option>
                    <option value="frosted">Frosted Light Glass</option>
                    <option value="ivory-linen">Ivory Parchment Card</option>
                  </select>
                </div>
                <SliderRow label="Panel Opacity" value={config.glassOpacity} min={10} max={85} unit="%" onChange={(v) => update('glassOpacity', v)} />
                <SliderRow label="Panel Corner Radius" value={config.glassRadius} min={0} max={60} unit="px" onChange={(v) => update('glassRadius', v)} />

                <ToggleRow
                  label="55. Show Subtle Noor Watermark"
                  checked={config.showWatermark}
                  onChange={(v) => update('showWatermark', v)}
                />

                <div className="space-y-2 border-t border-[#E0E6E2] pt-4 dark:border-[#273430]">
                  <span className="block text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                    56. Export Format &amp; Resolution
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['png', 'jpeg', 'webp'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => update('exportFormat', fmt)}
                        className={`min-h-[38px] rounded-lg border text-xs font-medium uppercase cursor-pointer ${
                          config.exportFormat === fmt
                            ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white dark:border-[#55A99B] dark:bg-[#2A7F72]'
                            : 'border-[#E0E6E2] bg-[#F8F9F7] text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {([1, 2] as const).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => update('exportScale', sc)}
                        className={`min-h-[38px] rounded-lg border text-xs font-medium cursor-pointer ${
                          config.exportScale === sc
                            ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white dark:border-[#55A99B] dark:bg-[#2A7F72]'
                            : 'border-[#E0E6E2] bg-[#F8F9F7] text-[#17211D] dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]'
                        }`}
                      >
                        {sc === 1 ? '1x Standard HD' : '2x Ultra HD'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 border-t border-[#E0E6E2] pt-4 dark:border-[#273430]">
                  <button
                    type="button"
                    onClick={handleSavePreset}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#F8F9F7] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save Design</span>
                  </button>
                  {hasSaved && (
                    <button
                      type="button"
                      onClick={handleLoadSaved}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#1D6A5F]/40 bg-[#1D6A5F]/10 px-3 text-xs font-medium text-[#1D6A5F] hover:bg-[#1D6A5F]/15 cursor-pointer dark:border-[#55A99B]/40 dark:bg-[#55A99B]/15 dark:text-[#55A99B]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Load Saved</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};
