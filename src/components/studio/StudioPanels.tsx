import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  Lock,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
} from 'lucide-react';
import { SURAHS } from '../../data/surahs';
import { fetchSurah } from '../../lib/quranService';
import type { AyahData } from '../../types';
import {
  COLOR_SWATCHES,
  CURATED_AYATS,
  EMPHASIS_ANIMATIONS,
  ENTRANCE_ANIMATIONS,
  FONT_OPTIONS,
  ORNAMENT_ITEMS,
  STUDIO_BG_IMAGES,
  STUDIO_GRADIENTS,
  STUDIO_TEMPLATES,
  nextLayerId,
} from './studioAssets';
import type {
  BgMotion,
  FrameStyle,
  OrnamentType,
  ParticleStyle,
  PatternStyle,
  ShapeType,
  StudioBackground,
  StudioLayer,
  StudioScene,
  StudioTemplate,
} from './studioTypes';

export type StudioTab =
  | 'templates'
  | 'ayat'
  | 'text'
  | 'background'
  | 'stickers'
  | 'animate'
  | 'layers';

interface PanelProps {
  scene: StudioScene;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onApplyTemplate: (tpl: StudioTemplate) => void;
  onUpdateScene: (updater: (prev: StudioScene) => StudioScene, commitHistory?: boolean) => void;
  onUpdateLayer: (id: string, patch: Partial<StudioLayer>, commitHistory?: boolean) => void;
  onAddLayer: (layer: StudioLayer) => void;
  onDeleteLayer: (id: string) => void;
  onDuplicateLayer: (id: string) => void;
  onMoveLayer: (id: string, dir: 'up' | 'down') => void;
  onReplay: () => void;
  onToast: (msg: string) => void;
}

const RangeRow: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, step = 1, suffix = '', onChange }) => (
  <label className="block space-y-1">
    <div className="flex items-center justify-between text-[11.5px] font-medium text-[#46564F] dark:text-[#B5C4BE]">
      <span>{label}</span>
      <span className="font-mono text-[11px] tabular-nums text-[#1D6A5F] dark:text-[#6CC0B1]">
        {Number.isInteger(step) ? Math.round(value) : value.toFixed(2)}
        {suffix}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#DCE4DE] accent-[#1D6A5F] dark:bg-[#24342E]"
    />
  </label>
);

const ColorRow: React.FC<{
  label: string;
  value: string;
  onChange: (c: string) => void;
}> = ({ label, value, onChange }) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between">
      <span className="text-[11.5px] font-medium text-[#46564F] dark:text-[#B5C4BE]">{label}</span>
      <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-mono text-[#64746D] dark:text-[#8E9F98]">
        <span>{value.toUpperCase()}</span>
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : '#FFFFFF'}
          onChange={(e) => onChange(e.target.value)}
          className="h-6 w-6 cursor-pointer rounded border border-[#D4DFD8] bg-transparent p-0 dark:border-[#2C3E37]"
        />
      </label>
    </div>
    <div className="flex flex-wrap gap-1.5">
      {COLOR_SWATCHES.map((sw) => (
        <button
          key={sw}
          type="button"
          onClick={() => onChange(sw)}
          title={sw}
          className={`h-5 w-5 rounded-md border transition-transform cursor-pointer hover:scale-110 ${
            value.toLowerCase() === sw.toLowerCase()
              ? 'border-[#1D6A5F] ring-2 ring-[#1D6A5F]/40'
              : 'border-black/15 dark:border-white/20'
          }`}
          style={{ backgroundColor: sw }}
        />
      ))}
    </div>
  </div>
);

export const TemplatesPanel: React.FC<PanelProps> = ({ onApplyTemplate }) => (
  <div className="space-y-3">
    <p className="text-xs leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
      Tap any 3D preset to load background, lighting, ornamental frame, fonts, and animations.
    </p>
    <div className="grid grid-cols-2 gap-2.5">
      {STUDIO_TEMPLATES.map((tpl) => (
        <button
          key={tpl.id}
          type="button"
          onClick={() => onApplyTemplate(tpl)}
          className="group overflow-hidden rounded-xl border border-[#DCE4DE] text-left transition-all hover:border-[#1D6A5F] cursor-pointer dark:border-[#24322D]"
        >
          <div
            className="flex h-20 flex-col items-center justify-center p-2 text-center"
            style={{ background: tpl.previewBg }}
          >
            <span
              className="font-arabic text-lg font-semibold leading-none"
              style={{ color: tpl.previewAccent }}
            >
              نُورٌ
            </span>
            <span className="mt-1 text-[10px] font-medium text-white/80">
              {tpl.scene.aspect.toUpperCase()}
            </span>
          </div>
          <div className="bg-[#FFFFFF] px-2.5 py-2 dark:bg-[#16201D]">
            <p className="truncate text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              {tpl.name}
            </p>
            <p className="truncate text-[10.5px] text-[#64746D] dark:text-[#8E9F98]">{tpl.mood}</p>
          </div>
        </button>
      ))}
    </div>
  </div>
);

export const AyatPanel: React.FC<PanelProps> = ({ onAddLayer, onUpdateScene, onToast }) => {
  const [surahId, setSurahId] = useState<number>(94);
  const [ayahs, setAyahs] = useState<AyahData[]>([]);
  const [selectedAyahNum, setSelectedAyahNum] = useState<number>(6);
  const [loading, setLoading] = useState(false);

  const [customAr, setCustomAr] = useState('');
  const [customEn, setCustomEn] = useState('');
  const [customUr, setCustomUr] = useState('');
  const [customRef, setCustomRef] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchSurah(surahId)
      .then((content) => {
        if (!active) return;
        setAyahs(content.ayahs);
        setSelectedAyahNum(1);
      })
      .catch(() => {
        if (active) setAyahs([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [surahId]);

  const surahMeta = SURAHS.find((s) => s.number === surahId);
  const currentAyah = ayahs.find((a) => a.numberInSurah === selectedAyahNum);

  const applyAyatToCanvas = (ar: string, en: string, ur: string, ref: string) => {
    onUpdateScene((prev) => {
      const updated = prev.layers.map((l) => {
        if (l.name === 'Arabic Ayat') return { ...l, text: ar };
        if (l.name === 'English Translation') return { ...l, text: en ? `“${en}”` : '' };
        if (l.name === 'Urdu Translation') return { ...l, text: ur };
        if (l.name === 'Surah Reference') return { ...l, text: ref ? `— ${ref} —` : '' };
        return l;
      });
      const hasArabic = updated.some((l) => l.name === 'Arabic Ayat');
      if (!hasArabic && ar) {
        updated.push({
          id: nextLayerId('ar'),
          kind: 'text',
          name: 'Arabic Ayat',
          visible: true,
          locked: false,
          x: 0.5,
          y: 0.42,
          rotation: 0,
          scale: 1,
          opacity: 1,
          text: ar,
          isRtl: true,
          fontFamily: '"Scheherazade New", "Amiri", serif',
          fontSize: 80,
          fontWeight: 700,
          align: 'center',
          lineHeight: 1.5,
          maxWidthRatio: 0.85,
          color: '#FCE8B2',
          useGradient: true,
          gradientColor2: '#C8983E',
          extrudeDepth: 10,
          extrudeAngle: 135,
          extrudeColor: '#2B1D06',
          shadowBlur: 22,
          shadowColor: 'rgba(0,0,0,0.6)',
          shadowOffsetY: 12,
          animation: { entrance: 'fly-up', emphasis: 'shimmer', duration: 0.9, delay: 0.1 },
        });
      }
      return { ...prev, layers: updated };
    }, true);
    onToast('Ayat placed on canvas!');
  };

  const addSingleText = (label: string, text: string, isRtl: boolean, fontFamily: string, size: number) => {
    if (!text.trim()) return;
    onAddLayer({
      id: nextLayerId('txt'),
      kind: 'text',
      name: label,
      visible: true,
      locked: false,
      x: 0.5,
      y: 0.5,
      rotation: 0,
      scale: 1,
      opacity: 1,
      text: text.trim(),
      isRtl,
      fontFamily,
      fontSize: size,
      fontWeight: isRtl ? 700 : 600,
      align: 'center',
      lineHeight: isRtl ? 1.65 : 1.35,
      maxWidthRatio: 0.82,
      color: '#FCE8B2',
      useGradient: false,
      extrudeDepth: 8,
      extrudeAngle: 135,
      extrudeColor: '#1E1608',
      shadowBlur: 18,
      shadowColor: 'rgba(0,0,0,0.55)',
      shadowOffsetY: 10,
      animation: { entrance: 'zoom-in', emphasis: 'none', duration: 0.8, delay: 0.1 },
    });
  };

  return (
    <div className="space-y-5">
      {/* Live 114 Surah Quran Picker */}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold text-[#1D6A5F] dark:text-[#6CC0B1]">
          Pick Any Ayat (All 114 Surahs)
        </p>
        <div className="grid grid-cols-1 gap-2">
          <select
            value={surahId}
            onChange={(e) => setSurahId(Number(e.target.value))}
            className="h-9 w-full rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2.5 text-xs text-[#17211D] focus:border-[#1D6A5F] focus:outline-none dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
          >
            {SURAHS.map((s) => (
              <option key={s.number} value={s.number}>
                {s.number}. {s.englishName} ({s.numberOfAyahs} Ayats)
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <select
              value={selectedAyahNum}
              onChange={(e) => setSelectedAyahNum(Number(e.target.value))}
              disabled={loading || ayahs.length === 0}
              className="h-9 flex-1 rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2.5 text-xs text-[#17211D] focus:border-[#1D6A5F] focus:outline-none dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
            >
              {ayahs.map((a) => (
                <option key={a.numberInSurah} value={a.numberInSurah}>
                  Ayat {a.numberInSurah}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={!currentAyah}
              onClick={() => {
                if (!currentAyah) return;
                applyAyatToCanvas(
                  currentAyah.arabic,
                  currentAyah.english,
                  currentAyah.urdu,
                  `Surah ${surahMeta?.englishName ?? surahId} ${surahId}:${currentAyah.numberInSurah}`
                );
              }}
              className="h-9 rounded-lg bg-[#1D6A5F] px-3 text-xs font-semibold text-white hover:bg-[#155249] disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              Replace Ayat
            </button>
          </div>
        </div>

        {loading && (
          <p className="text-[11px] text-[#64746D] dark:text-[#8E9F98]">Loading Surah text…</p>
        )}

        {currentAyah && !loading && (
          <div className="space-y-2 rounded-xl border border-[#DCE4DE] bg-[#FAF9F6] p-3 text-xs dark:border-[#24322D] dark:bg-[#16201D]">
            <p dir="rtl" className="font-arabic text-lg leading-loose text-[#17211D] dark:text-[#F4E3B8]">
              {currentAyah.arabic}
            </p>
            <p className="text-[11.5px] leading-relaxed text-[#52625B] dark:text-[#B5C4BE]">
              {currentAyah.english}
            </p>
            <p dir="rtl" className="font-urdu text-sm leading-loose text-[#52625B] dark:text-[#B5C4BE]">
              {currentAyah.urdu}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  addSingleText('Arabic Ayat', currentAyah.arabic, true, '"Scheherazade New", "Amiri", serif', 76)
                }
                className="rounded-md border border-[#D4DFD8] px-2 py-1 text-[11px] font-medium hover:bg-[#EEF2EF] cursor-pointer dark:border-[#2A3B34] dark:text-[#EAF0EC]"
              >
                + Arabic
              </button>
              <button
                type="button"
                onClick={() =>
                  addSingleText('English Text', currentAyah.english, false, '"Cormorant Garamond", Georgia, serif', 44)
                }
                className="rounded-md border border-[#D4DFD8] px-2 py-1 text-[11px] font-medium hover:bg-[#EEF2EF] cursor-pointer dark:border-[#2A3B34] dark:text-[#EAF0EC]"
              >
                + English
              </button>
              <button
                type="button"
                onClick={() =>
                  addSingleText('Urdu Text', currentAyah.urdu, true, '"Noto Nastaliq Urdu", "Amiri", serif', 38)
                }
                className="rounded-md border border-[#D4DFD8] px-2 py-1 text-[11px] font-medium hover:bg-[#EEF2EF] cursor-pointer dark:border-[#2A3B34] dark:text-[#EAF0EC]"
              >
                + Urdu
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Curated Quick Ayats */}
      <div className="space-y-2 border-t border-[#E4EAE6] pt-4 dark:border-[#202E29]">
        <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
          Popular Ready Ayats
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {CURATED_AYATS.map((a) => (
            <button
              key={a.ref}
              type="button"
              onClick={() => applyAyatToCanvas(a.arabic, a.english, a.urdu, a.ref)}
              className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8E4] bg-[#FFFFFF] px-3 py-2 text-left hover:border-[#1D6A5F] cursor-pointer dark:border-[#24322D] dark:bg-[#16201D]"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                  {a.label}
                </p>
                <p className="truncate text-[10.5px] text-[#64746D] dark:text-[#8E9F98]">{a.ref}</p>
              </div>
              <span dir="rtl" className="font-arabic text-sm text-[#9A7D43] dark:text-[#E8C97E]">
                {a.arabic.slice(0, 18)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Write Custom Ayat / Dua / Name */}
      <div className="space-y-2 border-t border-[#E4EAE6] pt-4 dark:border-[#202E29]">
        <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
          Apni Marzi ki Ayat / Text Likhein
        </p>
        <input
          dir="rtl"
          value={customAr}
          onChange={(e) => setCustomAr(e.target.value)}
          placeholder="Arabic ayat ya dua likhein…"
          className="h-9 w-full rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2.5 font-arabic text-base text-[#17211D] dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
        />
        <textarea
          rows={2}
          value={customEn}
          onChange={(e) => setCustomEn(e.target.value)}
          placeholder="English / Roman Urdu quote…"
          className="w-full resize-none rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2.5 py-2 text-xs text-[#17211D] dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
        />
        <input
          dir="rtl"
          value={customUr}
          onChange={(e) => setCustomUr(e.target.value)}
          placeholder="اردو ترجمہ یا شعر لکھیں…"
          className="h-9 w-full rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2.5 font-urdu text-sm text-[#17211D] dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
        />
        <input
          value={customRef}
          onChange={(e) => setCustomRef(e.target.value)}
          placeholder="Reference / Your Name"
          className="h-9 w-full rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2.5 text-xs text-[#17211D] dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
        />
        <button
          type="button"
          onClick={() => {
            if (!customAr && !customEn && !customUr) return;
            applyAyatToCanvas(customAr, customEn, customUr, customRef);
          }}
          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#1D6A5F] text-xs font-semibold text-white hover:bg-[#155249] cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Apply Custom Ayat</span>
        </button>
      </div>
    </div>
  );
};

export const TextAnd3DPanel: React.FC<PanelProps> = ({
  scene,
  selectedId,
  onAddLayer,
  onUpdateLayer,
  onUpdateScene,
}) => {
  const layer = scene.layers.find((l) => l.id === selectedId) ?? null;

  const addCustomText = (label: string, text: string, isRtl = false, font = '"Playfair Display", Georgia, serif', size = 56) => {
    onAddLayer({
      id: nextLayerId('txt'),
      kind: 'text',
      name: label,
      visible: true,
      locked: false,
      x: 0.5,
      y: 0.5,
      rotation: 0,
      scale: 1,
      opacity: 1,
      text,
      isRtl,
      fontFamily: font,
      fontSize: size,
      fontWeight: 700,
      align: 'center',
      lineHeight: isRtl ? 1.7 : 1.25,
      maxWidthRatio: 0.85,
      color: '#FCE8B2',
      useGradient: true,
      gradientColor2: '#D49A3A',
      extrudeDepth: 12,
      extrudeAngle: 135,
      extrudeColor: '#241805',
      shadowBlur: 20,
      shadowColor: 'rgba(0,0,0,0.6)',
      shadowOffsetY: 12,
      animation: { entrance: 'zoom-in', emphasis: 'float', duration: 0.8, delay: 0.1 },
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => addCustomText('3D Heading', 'SubhanAllah', false, '"Playfair Display", Georgia, serif', 76)}
          className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#1D6A5F] px-2 text-xs font-semibold text-white hover:bg-[#155249] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>3D Heading</span>
        </button>
        <button
          type="button"
          onClick={() => addCustomText('Arabic Text', 'سُبْحَانَ اللَّهِ', true, '"Scheherazade New", "Amiri", serif', 84)}
          className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2 text-xs font-semibold text-[#17211D] hover:bg-[#EEF2EF] cursor-pointer dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Arabic Callig</span>
        </button>
      </div>

      {/* Global 3D Camera Perspective Tilt */}
      <div className="space-y-2.5 rounded-xl border border-[#DCE4DE] bg-[#FAF9F6] p-3 dark:border-[#24322D] dark:bg-[#16201D]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            3D Scene Tilt (Stage)
          </p>
          <button
            type="button"
            onClick={() => onUpdateScene((p) => ({ ...p, stageTiltX: 0, stageTiltY: 0 }))}
            className="text-[11px] font-medium text-[#1D6A5F] hover:underline cursor-pointer dark:text-[#6CC0B1]"
          >
            Reset Flat
          </button>
        </div>
        <RangeRow
          label="Vertical Tilt (Rotate X)"
          value={scene.stageTiltX}
          min={-20}
          max={20}
          suffix="°"
          onChange={(v) => onUpdateScene((p) => ({ ...p, stageTiltX: v }))}
        />
        <RangeRow
          label="Horizontal Tilt (Rotate Y)"
          value={scene.stageTiltY}
          min={-20}
          max={20}
          suffix="°"
          onChange={(v) => onUpdateScene((p) => ({ ...p, stageTiltY: v }))}
        />
      </div>

      {!layer ? (
        <p className="rounded-xl border border-dashed border-[#D4DFD8] p-4 text-center text-xs text-[#64746D] dark:border-[#26352F]">
          Tap any text, ornament, or shape on the canvas to edit its 3D depth, font, color, and glow.
        </p>
      ) : (
        <div className="space-y-3.5">
          <p className="text-xs font-semibold text-[#9A7D43] dark:text-[#E8C97E]">
            Editing: {layer.name}
          </p>

          {layer.kind === 'text' && (
            <>
              <textarea
                rows={3}
                dir={layer.isRtl ? 'rtl' : 'ltr'}
                value={layer.text || ''}
                onChange={(e) => onUpdateLayer(layer.id, { text: e.target.value })}
                className="w-full resize-none rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2.5 py-2 text-xs text-[#17211D] dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
              />

              <select
                value={layer.fontFamily}
                onChange={(e) => onUpdateLayer(layer.id, { fontFamily: e.target.value })}
                className="h-9 w-full rounded-lg border border-[#D4DFD8] bg-[#FAF9F6] px-2.5 text-xs text-[#17211D] dark:border-[#283832] dark:bg-[#17221E] dark:text-[#EAF0EC]"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f.id} value={f.family}>
                    {f.label} · {f.category}
                  </option>
                ))}
              </select>

              <div className="flex flex-wrap gap-1.5">
                {(['left', 'center', 'right'] as const).map((al) => (
                  <button
                    key={al}
                    type="button"
                    onClick={() => onUpdateLayer(layer.id, { align: al })}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium capitalize cursor-pointer ${
                      layer.align === al
                        ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white'
                        : 'border-[#DCE4DE] text-[#52625B] dark:border-[#26352F] dark:text-[#9AA9A2]'
                    }`}
                  >
                    {al}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onUpdateLayer(layer.id, { italic: !layer.italic })}
                  className={`rounded-md border px-2.5 py-1 text-[11px] italic font-semibold cursor-pointer ${
                    layer.italic
                      ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white'
                      : 'border-[#DCE4DE] text-[#52625B] dark:border-[#26352F] dark:text-[#9AA9A2]'
                  }`}
                >
                  I
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateLayer(layer.id, { fontWeight: layer.fontWeight === 700 ? 400 : 700 })
                  }
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    layer.fontWeight === 700
                      ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white'
                      : 'border-[#DCE4DE] text-[#52625B] dark:border-[#26352F] dark:text-[#9AA9A2]'
                  }`}
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateLayer(layer.id, { isRtl: !layer.isRtl })}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                    layer.isRtl
                      ? 'border-[#9A7D43] bg-[#9A7D43] text-white'
                      : 'border-[#DCE4DE] text-[#52625B] dark:border-[#26352F] dark:text-[#9AA9A2]'
                  }`}
                >
                  RTL
                </button>
              </div>

              <RangeRow
                label="Font Size"
                value={layer.fontSize ?? 48}
                min={18}
                max={180}
                suffix="px"
                onChange={(v) => onUpdateLayer(layer.id, { fontSize: v })}
              />
              <RangeRow
                label="Line Height"
                value={layer.lineHeight ?? 1.35}
                min={0.9}
                max={2.6}
                step={0.05}
                onChange={(v) => onUpdateLayer(layer.id, { lineHeight: v })}
              />
              <RangeRow
                label="Text Box Width"
                value={(layer.maxWidthRatio ?? 0.82) * 100}
                min={30}
                max={96}
                suffix="%"
                onChange={(v) => onUpdateLayer(layer.id, { maxWidthRatio: v / 100 })}
              />
            </>
          )}

          {/* Colors & Gradient */}
          <ColorRow
            label={layer.useGradient ? 'Primary Color (Top)' : 'Fill Color'}
            value={layer.color}
            onChange={(c) => onUpdateLayer(layer.id, { color: c })}
          />

          {layer.kind === 'text' && (
            <div className="space-y-2 rounded-xl border border-[#E2E8E4] p-2.5 dark:border-[#24322D]">
              <label className="flex items-center gap-2 text-xs font-medium text-[#17211D] cursor-pointer dark:text-[#EAF0EC]">
                <input
                  type="checkbox"
                  checked={Boolean(layer.useGradient)}
                  onChange={(e) =>
                    onUpdateLayer(layer.id, {
                      useGradient: e.target.checked,
                      gradientColor2: layer.gradientColor2 || '#C8983E',
                    })
                  }
                />
                <span>Gradient Metallic Text</span>
              </label>
              {layer.useGradient && (
                <ColorRow
                  label="Gradient Color (Bottom)"
                  value={layer.gradientColor2 || '#C8983E'}
                  onChange={(c) => onUpdateLayer(layer.id, { gradientColor2: c })}
                />
              )}
            </div>
          )}

          {/* 3D Extrude & Skew */}
          <div className="space-y-2.5 border-t border-[#E4EAE6] pt-3 dark:border-[#202E29]">
            <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              3D Depth &amp; Transform
            </p>
            <RangeRow
              label="3D Extrude Depth"
              value={layer.extrudeDepth ?? 0}
              min={0}
              max={28}
              suffix="px"
              onChange={(v) => onUpdateLayer(layer.id, { extrudeDepth: v })}
            />
            {(layer.extrudeDepth ?? 0) > 0 && (
              <>
                <RangeRow
                  label="3D Extrude Angle"
                  value={layer.extrudeAngle ?? 135}
                  min={0}
                  max={360}
                  suffix="°"
                  onChange={(v) => onUpdateLayer(layer.id, { extrudeAngle: v })}
                />
                <ColorRow
                  label="3D Side / Depth Color"
                  value={layer.extrudeColor || '#2B1D06'}
                  onChange={(c) => onUpdateLayer(layer.id, { extrudeColor: c })}
                />
              </>
            )}
            <RangeRow
              label="3D Skew X"
              value={layer.tiltX ?? 0}
              min={-0.45}
              max={0.45}
              step={0.02}
              onChange={(v) => onUpdateLayer(layer.id, { tiltX: v })}
            />
            <RangeRow
              label="3D Skew Y"
              value={layer.tiltY ?? 0}
              min={-0.45}
              max={0.45}
              step={0.02}
              onChange={(v) => onUpdateLayer(layer.id, { tiltY: v })}
            />
            <RangeRow
              label="Scale"
              value={layer.scale}
              min={0.35}
              max={2.4}
              step={0.05}
              suffix="×"
              onChange={(v) => onUpdateLayer(layer.id, { scale: v })}
            />
            <RangeRow
              label="Rotation"
              value={layer.rotation}
              min={-180}
              max={180}
              suffix="°"
              onChange={(v) => onUpdateLayer(layer.id, { rotation: v })}
            />
            <RangeRow
              label="Opacity"
              value={layer.opacity * 100}
              min={10}
              max={100}
              suffix="%"
              onChange={(v) => onUpdateLayer(layer.id, { opacity: v / 100 })}
            />
          </div>

          {/* Outline, Glow, Shadow & Glass Box */}
          <div className="space-y-2.5 border-t border-[#E4EAE6] pt-3 dark:border-[#202E29]">
            <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Glow, Outline &amp; Glass Box
            </p>
            <RangeRow
              label="Outline / Stroke"
              value={layer.strokeWidth ?? 0}
              min={0}
              max={14}
              suffix="px"
              onChange={(v) => onUpdateLayer(layer.id, { strokeWidth: v })}
            />
            {(layer.strokeWidth ?? 0) > 0 && (
              <ColorRow
                label="Outline Color"
                value={layer.strokeColor || '#000000'}
                onChange={(c) => onUpdateLayer(layer.id, { strokeColor: c })}
              />
            )}
            <RangeRow
              label="Neon / Soft Glow"
              value={layer.glowBlur ?? 0}
              min={0}
              max={55}
              suffix="px"
              onChange={(v) => onUpdateLayer(layer.id, { glowBlur: v })}
            />
            <RangeRow
              label="Drop Shadow Blur"
              value={layer.shadowBlur ?? 0}
              min={0}
              max={55}
              suffix="px"
              onChange={(v) => onUpdateLayer(layer.id, { shadowBlur: v })}
            />
            {layer.kind === 'text' && (
              <div className="space-y-2 rounded-xl border border-[#E2E8E4] p-2.5 dark:border-[#24322D]">
                <label className="flex items-center gap-2 text-xs font-medium text-[#17211D] cursor-pointer dark:text-[#EAF0EC]">
                  <input
                    type="checkbox"
                    checked={Boolean(layer.backdropEnabled)}
                    onChange={(e) => onUpdateLayer(layer.id, { backdropEnabled: e.target.checked })}
                  />
                  <span>Glass Box Behind Text</span>
                </label>
                {layer.backdropEnabled && (
                  <>
                    <RangeRow
                      label="Box Opacity"
                      value={(layer.backdropOpacity ?? 0.32) * 100}
                      min={5}
                      max={95}
                      suffix="%"
                      onChange={(v) => onUpdateLayer(layer.id, { backdropOpacity: v / 100 })}
                    />
                    <RangeRow
                      label="Corner Radius"
                      value={layer.backdropRadius ?? 20}
                      min={0}
                      max={60}
                      suffix="px"
                      onChange={(v) => onUpdateLayer(layer.id, { backdropRadius: v })}
                    />
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const BackgroundPanel: React.FC<PanelProps> = ({ scene, onUpdateScene, onToast }) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const bg = scene.background;

  const patchBg = (patch: Partial<StudioBackground>) =>
    onUpdateScene((prev) => ({ ...prev, background: { ...prev.background, ...patch } }));

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        patchBg({ mode: 'image', customImageSrc: reader.result });
        onToast('Custom photo applied as background!');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Mode Switch */}
      <div className="flex rounded-lg bg-[#EEF1EC] p-0.5 text-xs dark:bg-[#18221E]">
        {(['image', 'gradient', 'solid'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => patchBg({ mode: m })}
            className={`flex-1 rounded-md py-1.5 font-medium capitalize cursor-pointer ${
              bg.mode === m
                ? 'bg-white text-[#14201B] shadow-xs dark:bg-[#24342E] dark:text-[#F0F5F2]'
                : 'text-[#5B6B64] dark:text-[#9AA9A2]'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {bg.mode === 'image' && (
        <div className="space-y-3">
          <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#1D6A5F]/60 bg-[#EEF6F3] text-xs font-semibold text-[#154F47] hover:bg-[#E1EFEA] cursor-pointer dark:border-[#55A99B]/50 dark:bg-[#172822] dark:text-[#84D1C2]"
          >
            <Upload className="h-4 w-4" />
            <span>Upload Your Own Photo</span>
          </button>

          <div className="grid grid-cols-3 gap-1.5">
            {STUDIO_BG_IMAGES.map((img) => (
              <button
                key={img.id}
                type="button"
                onClick={() => patchBg({ imageId: img.id, customImageSrc: undefined })}
                className={`group relative h-16 overflow-hidden rounded-lg border cursor-pointer ${
                  bg.imageId === img.id && !bg.customImageSrc
                    ? 'border-[#1D6A5F] ring-2 ring-[#1D6A5F]/40'
                    : 'border-[#DCE4DE] dark:border-[#24322D]'
                }`}
              >
                <img src={img.src} alt={img.label} className="h-full w-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-black/55 px-1 py-0.5 text-[9px] font-medium text-white truncate">
                  {img.label}
                </span>
              </button>
            ))}
          </div>

          <div className="space-y-2.5 border-t border-[#E4EAE6] pt-3 dark:border-[#202E29]">
            <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
              Photo Filters (PicsArt Controls)
            </p>
            <RangeRow label="Brightness" value={bg.brightness} min={40} max={155} suffix="%" onChange={(v) => patchBg({ brightness: v })} />
            <RangeRow label="Contrast" value={bg.contrast} min={50} max={160} suffix="%" onChange={(v) => patchBg({ contrast: v })} />
            <RangeRow label="Saturation" value={bg.saturation} min={0} max={190} suffix="%" onChange={(v) => patchBg({ saturation: v })} />
            <RangeRow label="Blur" value={bg.blur} min={0} max={20} suffix="px" onChange={(v) => patchBg({ blur: v })} />
          </div>
        </div>
      )}

      {bg.mode === 'gradient' && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-1.5">
            {STUDIO_GRADIENTS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => patchBg({ gradientId: g.id, customGrad1: g.c1, customGrad2: g.c2, gradAngle: g.angle })}
                className={`h-14 rounded-lg border text-[10px] font-medium text-white shadow-inner cursor-pointer ${
                  bg.gradientId === g.id ? 'border-[#1D6A5F] ring-2 ring-[#1D6A5F]/40' : 'border-black/15'
                }`}
                style={{ background: `linear-gradient(${g.angle}deg, ${g.c1}, ${g.c2})` }}
              >
                <span className="drop-shadow-xs">{g.label}</span>
              </button>
            ))}
          </div>
          <ColorRow label="Gradient Start" value={bg.customGrad1} onChange={(c) => patchBg({ customGrad1: c })} />
          <ColorRow label="Gradient End" value={bg.customGrad2} onChange={(c) => patchBg({ customGrad2: c })} />
          <RangeRow label="Angle" value={bg.gradAngle} min={0} max={360} suffix="°" onChange={(v) => patchBg({ gradAngle: v })} />
        </div>
      )}

      {bg.mode === 'solid' && (
        <ColorRow label="Solid Background Color" value={bg.solidColor} onChange={(c) => patchBg({ solidColor: c })} />
      )}

      {/* Tint, Vignette, Pattern & Frame */}
      <div className="space-y-2.5 border-t border-[#E4EAE6] pt-3 dark:border-[#202E29]">
        <RangeRow label="Dark/Light Overlay" value={bg.overlayOpacity * 100} min={0} max={90} suffix="%" onChange={(v) => patchBg({ overlayOpacity: v / 100 })} />
        <ColorRow label="Overlay Color" value={bg.overlayColor} onChange={(c) => patchBg({ overlayColor: c })} />
        <RangeRow label="Vignette Focus" value={bg.vignette * 100} min={0} max={95} suffix="%" onChange={(v) => patchBg({ vignette: v / 100 })} />
      </div>

      <div className="space-y-2.5 border-t border-[#E4EAE6] pt-3 dark:border-[#202E29]">
        <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
          Islamic Pattern &amp; Frame
        </p>
        <div className="flex flex-wrap gap-1.5">
          {(['none', 'stars', 'diamonds', 'grid', 'rings'] as PatternStyle[]).map((pat) => (
            <button
              key={pat}
              type="button"
              onClick={() => patchBg({ pattern: pat })}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium capitalize cursor-pointer ${
                bg.pattern === pat
                  ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white'
                  : 'border-[#DCE4DE] text-[#52625B] dark:border-[#26352F] dark:text-[#9AA9A2]'
              }`}
            >
              {pat}
            </button>
          ))}
        </div>
        {bg.pattern !== 'none' && (
          <RangeRow label="Pattern Strength" value={bg.patternOpacity * 100} min={2} max={35} suffix="%" onChange={(v) => patchBg({ patternOpacity: v / 100 })} />
        )}

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(['none', 'corners', 'double', 'arch', 'minimal'] as FrameStyle[]).map((fr) => (
            <button
              key={fr}
              type="button"
              onClick={() => onUpdateScene((p) => ({ ...p, frame: fr }))}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium capitalize cursor-pointer ${
                scene.frame === fr
                  ? 'border-[#9A7D43] bg-[#9A7D43] text-white'
                  : 'border-[#DCE4DE] text-[#52625B] dark:border-[#26352F] dark:text-[#9AA9A2]'
              }`}
            >
              {fr}
            </button>
          ))}
        </div>
        {scene.frame !== 'none' && (
          <ColorRow label="Frame Color" value={scene.frameColor} onChange={(c) => onUpdateScene((p) => ({ ...p, frameColor: c }))} />
        )}
      </div>
    </div>
  );
};

export const StickersPanel: React.FC<PanelProps> = ({ onAddLayer, onToast }) => {
  const fileRef = useRef<HTMLInputElement | null>(null);

  const addOrnament = (orn: OrnamentType, label: string) => {
    onAddLayer({
      id: nextLayerId('orn'),
      kind: 'ornament',
      name: label,
      visible: true,
      locked: false,
      x: 0.5,
      y: 0.25,
      rotation: 0,
      scale: 1,
      opacity: 0.94,
      ornament: orn,
      width: orn === 'divider' ? 320 : orn === 'bismillah' ? 520 : 120,
      height: orn === 'divider' ? 36 : orn === 'bismillah' ? 92 : 120,
      color: '#E8C97E',
      extrudeDepth: 6,
      extrudeColor: '#2B1D06',
      glowBlur: 18,
      glowColor: 'rgba(232,201,126,0.5)',
      animation: { entrance: 'zoom-in', emphasis: 'float', duration: 0.8, delay: 0.1 },
    });
  };

  const addShape = (shape: ShapeType, label: string) => {
    onAddLayer({
      id: nextLayerId('shp'),
      kind: 'shape',
      name: label,
      visible: true,
      locked: false,
      x: 0.5,
      y: 0.5,
      rotation: 0,
      scale: 1,
      opacity: shape === 'glow' ? 0.45 : shape === 'card' ? 0.3 : 0.7,
      shape,
      width: shape === 'card' ? 760 : shape === 'bar' ? 420 : 280,
      height: shape === 'card' ? 540 : shape === 'bar' ? 14 : 280,
      color: shape === 'glow' ? '#E8C97E' : shape === 'card' ? '#081814' : '#E8C97E',
      borderWidth: 3,
      borderColor: '#E8C97E',
      backdropRadius: 34,
      animation: { entrance: 'fade', emphasis: 'none', duration: 0.7, delay: 0 },
    });
  };

  const handleUploadSticker = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAddLayer({
          id: nextLayerId('img'),
          kind: 'image',
          name: 'Photo / Logo',
          visible: true,
          locked: false,
          x: 0.5,
          y: 0.5,
          rotation: 0,
          scale: 1,
          opacity: 1,
          imageSrc: reader.result,
          width: 300,
          height: 300,
          backdropRadius: 24,
          color: '#FFFFFF',
          animation: { entrance: 'zoom-in', emphasis: 'none', duration: 0.8, delay: 0.1 },
        });
        onToast('Overlay image added!');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      <input ref={fileRef} type="file" accept="image/*" onChange={handleUploadSticker} className="hidden" />
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#1D6A5F]/60 bg-[#EEF6F3] text-xs font-semibold text-[#154F47] hover:bg-[#E1EFEA] cursor-pointer dark:border-[#55A99B]/50 dark:bg-[#172822] dark:text-[#84D1C2]"
      >
        <Upload className="h-4 w-4" />
        <span>Add Sticker / Logo Photo</span>
      </button>

      <div>
        <p className="mb-2 text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
          Islamic Ornaments
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {ORNAMENT_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => addOrnament(item.id, item.label)}
              className="rounded-lg border border-[#DCE4DE] bg-[#FAF9F6] px-2.5 py-2 text-xs font-medium text-[#17211D] hover:border-[#1D6A5F] cursor-pointer dark:border-[#24322D] dark:bg-[#16201D] dark:text-[#EAF0EC]"
            >
              + {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#E4EAE6] pt-3 dark:border-[#202E29]">
        <p className="mb-2 text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
          3D Shapes &amp; Glow
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              ['card', 'Glass Card'],
              ['glow', 'Light Halo'],
              ['ring', 'Gold Ring'],
              ['circle', 'Solid Circle'],
              ['bar', 'Accent Bar'],
            ] as [ShapeType, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => addShape(id, label)}
              className="rounded-lg border border-[#DCE4DE] bg-[#FAF9F6] px-2.5 py-2 text-xs font-medium text-[#17211D] hover:border-[#9A7D43] cursor-pointer dark:border-[#24322D] dark:bg-[#16201D] dark:text-[#EAF0EC]"
            >
              + {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AnimatePanel: React.FC<PanelProps> = ({
  scene,
  selectedId,
  onUpdateLayer,
  onUpdateScene,
  onReplay,
  onToast,
}) => {
  const [group, setGroup] = useState<'All' | 'Basic' | 'Slide' | '3D' | 'Reveal' | 'Dynamic'>('All');
  const [search, setSearch] = useState('');
  const [animMode, setAnimMode] = useState<'in' | 'loop'>('in');
  const layer = scene.layers.find((l) => l.id === selectedId) ?? null;

  const q = search.trim().toLowerCase();
  const filteredEntrances = ENTRANCE_ANIMATIONS.filter((a) => {
    const matchGroup = group === 'All' || a.group === group;
    const matchQuery = !q || a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q);
    return matchGroup && matchQuery;
  });
  const filteredLoops = EMPHASIS_ANIMATIONS.filter((a) => !q || a.label.toLowerCase().includes(q));

  const autoStagger = () => {
    onUpdateScene((prev) => ({
      ...prev,
      layers: prev.layers.map((l, idx) => ({
        ...l,
        animation: {
          ...l.animation,
          delay: Number((idx * 0.35).toFixed(2)),
        },
      })),
    }));
    onReplay();
    onToast('Sequential timing applied to all layers!');
  };

  const applyToAll = () => {
    if (!layer) return;
    onUpdateScene((prev) => ({
      ...prev,
      layers: prev.layers.map((l) => ({
        ...l,
        animation: {
          ...l.animation,
          entrance: layer.animation.entrance,
          emphasis: layer.animation.emphasis,
          duration: layer.animation.duration,
        },
      })),
    }));
    onReplay();
    onToast(`Applied "${layer.animation.entrance}" to all layers!`);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1D6A5F] px-2.5 text-[11.5px] font-semibold text-white hover:bg-[#155249] cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Replay</span>
        </button>
        <button
          type="button"
          onClick={autoStagger}
          className="h-8 rounded-lg border border-[#2C3B36] bg-[#192320] px-2.5 text-[11px] font-medium text-[#E4ECE8] hover:bg-[#22302B] cursor-pointer"
        >
          Sequence
        </button>
        {layer && (
          <button
            type="button"
            onClick={applyToAll}
            className="h-8 rounded-lg border border-[#9A7D43]/60 bg-[#272013] px-2.5 text-[11px] font-medium text-[#E8C97E] hover:bg-[#332917] cursor-pointer"
          >
            All Layers
          </button>
        )}
      </div>

      {/* Mode Tabs: In (36) vs Loop (24) = 60 Real Animations */}
      <div className="flex rounded-lg bg-[#18221E] p-0.5 text-[11.5px]">
        <button
          type="button"
          onClick={() => setAnimMode('in')}
          className={`flex-1 rounded-md py-1.5 font-semibold cursor-pointer ${
            animMode === 'in' ? 'bg-[#263630] text-[#F0F5F2]' : 'text-[#8FA099]'
          }`}
        >
          In ({ENTRANCE_ANIMATIONS.length})
        </button>
        <button
          type="button"
          onClick={() => setAnimMode('loop')}
          className={`flex-1 rounded-md py-1.5 font-semibold cursor-pointer ${
            animMode === 'loop' ? 'bg-[#263630] text-[#F0F5F2]' : 'text-[#8FA099]'
          }`}
        >
          Loop ({EMPHASIS_ANIMATIONS.length})
        </button>
      </div>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search 60 animations (flip, bounce, wipe…)"
        className="h-8 w-full rounded-lg border border-[#26352F] bg-[#16201D] px-2.5 text-xs text-[#EAF0EC] placeholder:text-[#6E8079] focus:border-[#1D6A5F] focus:outline-none"
      />

      {!layer ? (
        <p className="rounded-xl border border-dashed border-[#2C3E37] p-4 text-center text-xs text-[#8FA099]">
          Tap any text or ornament on the screen (or timeline bar) to animate it with 60 effects.
        </p>
      ) : (
        <div className="space-y-3">
          {animMode === 'in' ? (
            <>
              <div className="flex gap-1 overflow-x-auto pb-0.5">
                {(['All', 'Basic', 'Slide', '3D', 'Reveal', 'Dynamic'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGroup(g)}
                    className={`shrink-0 rounded-md px-2 py-1 text-[10.5px] font-medium cursor-pointer ${
                      group === g
                        ? 'bg-[#1D6A5F] text-white'
                        : 'bg-[#18221E] text-[#98A9A2] hover:bg-[#22302B]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {filteredEntrances.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      onUpdateLayer(layer.id, { animation: { ...layer.animation, entrance: a.id } });
                      onReplay();
                    }}
                    className={`rounded-lg border px-1.5 py-2 text-[10.5px] font-medium cursor-pointer truncate transition-colors ${
                      layer.animation.entrance === a.id
                        ? 'border-[#55C6B1] bg-[#1D6A5F] text-white'
                        : 'border-[#25342E] bg-[#151F1C] text-[#CBD6D1] hover:border-[#1D6A5F]'
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-3 gap-1.5">
              {filteredLoops.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    onUpdateLayer(layer.id, { animation: { ...layer.animation, emphasis: a.id } });
                    onReplay();
                  }}
                  className={`rounded-lg border px-1.5 py-2 text-[10.5px] font-medium cursor-pointer truncate transition-colors ${
                    layer.animation.emphasis === a.id
                      ? 'border-[#E8C97E] bg-[#9A7D43] text-white'
                      : 'border-[#25342E] bg-[#151F1C] text-[#CBD6D1] hover:border-[#9A7D43]'
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}

          <div className="space-y-2 border-t border-[#1F2C27] pt-2.5">
            <RangeRow
              label="Speed / Duration"
              value={layer.animation.duration}
              min={0.3}
              max={2.8}
              step={0.1}
              suffix="s"
              onChange={(v) => onUpdateLayer(layer.id, { animation: { ...layer.animation, duration: v } })}
            />
            <RangeRow
              label="Start Delay"
              value={layer.animation.delay}
              min={0}
              max={4}
              step={0.1}
              suffix="s"
              onChange={(v) => onUpdateLayer(layer.id, { animation: { ...layer.animation, delay: v } })}
            />
          </div>
        </div>
      )}

      {/* Scene-level particles & camera motion */}
      <div className="space-y-2 border-t border-[#1F2C27] pt-3">
        <p className="text-[11px] font-semibold text-[#CBD6D1]">Particles &amp; Background Motion</p>
        <div className="flex flex-wrap gap-1.5">
          {(['none', 'gold-dust', 'noor-orbs', 'starlight', 'bokeh'] as ParticleStyle[]).map((pt) => (
            <button
              key={pt}
              type="button"
              onClick={() => onUpdateScene((p) => ({ ...p, particles: pt }))}
              className={`rounded-md border px-2 py-1 text-[10px] font-medium capitalize cursor-pointer ${
                scene.particles === pt
                  ? 'border-[#1D6A5F] bg-[#1D6A5F] text-white'
                  : 'border-[#26352F] bg-[#151F1C] text-[#9AA9A2]'
              }`}
            >
              {pt.replace('-', ' ')}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['none', 'ken-burns', 'drift'] as BgMotion[]).map((bm) => (
            <button
              key={bm}
              type="button"
              onClick={() =>
                onUpdateScene((p) => ({ ...p, background: { ...p.background, motion: bm } }))
              }
              className={`rounded-md border px-2 py-1 text-[10px] font-medium capitalize cursor-pointer ${
                scene.background.motion === bm
                  ? 'border-[#9A7D43] bg-[#9A7D43] text-white'
                  : 'border-[#26352F] bg-[#151F1C] text-[#9AA9A2]'
              }`}
            >
              BG: {bm.replace('-', ' ')}
            </button>
          ))}
        </div>
        <RangeRow
          label="Total Video Length"
          value={scene.duration}
          min={3}
          max={8}
          step={1}
          suffix="s"
          onChange={(v) => onUpdateScene((p) => ({ ...p, duration: v }))}
        />
      </div>
    </div>
  );
};

export const LayersPanel: React.FC<PanelProps> = ({
  scene,
  selectedId,
  onSelect,
  onUpdateLayer,
  onDeleteLayer,
  onDuplicateLayer,
  onMoveLayer,
}) => (
  <div className="space-y-2">
    <p className="text-xs text-[#64746D] dark:text-[#8E9F98]">
      Top layers render in front. Drag directly on the canvas to reposition unlocked items.
    </p>
    <div className="space-y-1.5">
      {[...scene.layers].reverse().map((l) => {
        const active = l.id === selectedId;
        return (
          <div
            key={l.id}
            onClick={() => onSelect(l.id)}
            className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 cursor-pointer transition-colors ${
              active
                ? 'border-[#1D6A5F] bg-[#EEF6F3] dark:border-[#55A99B] dark:bg-[#182B25]'
                : 'border-[#E2E8E4] bg-[#FFFFFF] hover:bg-[#FAF9F6] dark:border-[#24322D] dark:bg-[#16201D]'
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                {l.name}
              </p>
              <p className="truncate text-[10px] text-[#64746D] dark:text-[#8E9F98] capitalize">
                {l.kind} · {l.animation.entrance !== 'none' ? l.animation.entrance : 'static'}
              </p>
            </div>
            <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => onMoveLayer(l.id, 'up')} title="Bring forward" className="p-1 text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] cursor-pointer">
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => onMoveLayer(l.id, 'down')} title="Send backward" className="p-1 text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] cursor-pointer">
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => onUpdateLayer(l.id, { visible: !l.visible })} title="Toggle visibility" className="p-1 text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] cursor-pointer">
                {l.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5 opacity-50" />}
              </button>
              <button type="button" onClick={() => onUpdateLayer(l.id, { locked: !l.locked })} title="Lock/Unlock" className="p-1 text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] cursor-pointer">
                {l.locked ? <Lock className="h-3.5 w-3.5 text-[#9A7D43]" /> : <Unlock className="h-3.5 w-3.5 opacity-60" />}
              </button>
              <button type="button" onClick={() => onDuplicateLayer(l.id)} title="Duplicate" className="p-1 text-[#52625B] hover:text-[#1D6A5F] dark:text-[#9AA9A2] cursor-pointer">
                <Copy className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => onDeleteLayer(l.id)} title="Delete" className="p-1 text-[#9F3A3A] hover:opacity-80 cursor-pointer">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
