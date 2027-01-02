import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Monitor,
  Pause,
  Play,
  RefreshCw,
  Smartphone,
  Sparkles,
  Square,
} from 'lucide-react';
import celestialDomeImg from '../assets/images/daily_celestial_dome_1798861005102.jpg';
import sanctuaryDawnImg from '../assets/images/daily_sanctuary_dawn_1798861005313.jpg';
import midnightDomeImg from '../assets/images/studio_bg_midnight_dome_1798718036977.jpg';
import goldLanternsImg from '../assets/images/studio_bg_gold_lanterns_1798718038234.jpg';
import emeraldTileImg from '../assets/images/studio_bg_emerald_tile_1798718038019.jpg';
import desertDuskImg from '../assets/images/studio_bg_desert_dusk_1798718038112.jpg';
import marbleArchImg from '../assets/images/studio_bg_marble_arch_1798718036495.jpg';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { BUNDLED_SURAHS } from '../data/bundledQuran';
import { getSurahMeta, RECITERS, SURAHS } from '../data/surahs';
import { fetchSurah } from '../lib/quranService';
import type { AyahData, SurahContent } from '../types';

interface Scene {
  id: string;
  label: string;
  image: string;
}

const SCENES: Scene[] = [
  { id: 'celestial', label: 'Celestial Dome', image: celestialDomeImg },
  { id: 'dawn', label: 'Sanctuary Dawn', image: sanctuaryDawnImg },
  { id: 'lanterns', label: 'Gold Lanterns', image: goldLanternsImg },
  { id: 'midnight', label: 'Midnight Dome', image: midnightDomeImg },
  { id: 'emerald', label: 'Emerald Tile', image: emeraldTileImg },
  { id: 'desert', label: 'Desert Dusk', image: desertDuskImg },
  { id: 'marble', label: 'Marble Arch', image: marbleArchImg },
];

type ClipMode = 'single' | 'three' | 'full';

interface Particle {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  alpha: number;
  phase: number;
}

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    x: (i * 0.6180339) % 1,
    y: ((i * 0.381966) + 0.17) % 1,
    r: 0.9 + (i % 4) * 0.75,
    speedY: 0.012 + (i % 5) * 0.005,
    speedX: ((i % 2 === 0 ? 1 : -1) * (0.004 + (i % 3) * 0.002)),
    alpha: 0.2 + (i % 5) * 0.11,
    phase: i * 1.1,
  }));
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function drawCoverKenBurns(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  progress: number,
  alpha: number,
  panDir: number
) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasRatio = w / h;
  let drawW = w;
  let drawH = h;
  if (imgRatio > canvasRatio) {
    drawH = h;
    drawW = h * imgRatio;
  } else {
    drawW = w;
    drawH = w / imgRatio;
  }
  const scale = 1.04 + 0.09 * Math.sin(progress * Math.PI);
  const panX = (progress - 0.5) * w * 0.045 * panDir;
  const panY = (progress - 0.5) * h * 0.025 * (panDir > 0 ? -1 : 1);
  const finalW = drawW * scale;
  const finalH = drawH * scale;
  const x = (w - finalW) / 2 + panX;
  const y = (h - finalH) / 2 + panY;
  ctx.drawImage(img, x, y, finalW, finalH);
  ctx.restore();
}

function pickSupportedMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'video/mp4;codecs=avc1',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
  ];
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported(type)) return type;
  }
  return '';
}

interface SurahCinemaPageProps {
  surahId: number;
}

export const SurahCinemaPage: React.FC<SurahCinemaPageProps> = ({ surahId }) => {
  const { navigate, settings, updateSettings, showToast } = useApp();
  const { track, isPlaying, playAyah, togglePlayPause } = useAudio();

  const [data, setData] = useState<SurahContent | null>(() => BUNDLED_SURAHS[surahId] ?? null);
  const [loading, setLoading] = useState(!BUNDLED_SURAHS[surahId]);
  const [error, setError] = useState<string | null>(null);
  const [ayahIndex, setAyahIndex] = useState(0);

  const [aspect, setAspect] = useState<'16:9' | '9:16'>('16:9');
  const [sceneIndex, setSceneIndex] = useState(0);
  const [autoSwitchScenes, setAutoSwitchScenes] = useState(true);
  const [showArabic, setShowArabic] = useState(true);
  const [showUrdu, setShowUrdu] = useState(true);
  const [showEnglish, setShowEnglish] = useState(true);
  const [showWatermark, setShowWatermark] = useState(true);
  const [fontScale, setFontScale] = useState(1);
  const [cleanMode, setCleanMode] = useState(false);

  // Video export state
  const [clipMode, setClipMode] = useState<ClipMode>('three');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState('');
  const [exportError, setExportError] = useState<string | null>(null);

  const previewParticlesRef = useRef<HTMLCanvasElement | null>(null);
  const stopExportRef = useRef<((cancel?: boolean) => void) | null>(null);
  const particlesData = useMemo(() => createParticles(36), []);

  const meta = getSurahMeta(surahId) ?? SURAHS[0];

  useEffect(() => {
    let cancelled = false;
    setAyahIndex(0);
    setError(null);
    if (BUNDLED_SURAHS[surahId]) {
      setData(BUNDLED_SURAHS[surahId]);
      setLoading(false);
    } else {
      setData(null);
      setLoading(true);
    }

    fetchSurah(surahId)
      .then((res) => {
        if (!cancelled) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoading(false);
          if (!BUNDLED_SURAHS[surahId]) {
            setError('Connect to internet once to load this Surah in Cinema Mode.');
          }
        }
      });

    return () => {
      cancelled = true;
    };
  }, [surahId]);

  // Cleanup any active video recording on unmount
  useEffect(() => {
    return () => {
      stopExportRef.current?.(true);
    };
  }, []);

  // Auto-cycle background Islamic pictures every 8 seconds
  useEffect(() => {
    if (!autoSwitchScenes) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % SCENES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [autoSwitchScenes]);

  // Live floating golden dust particle canvas overlay in preview
  useEffect(() => {
    const canvas = previewParticlesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();
    window.addEventListener('resize', resize);

    const render = (now: number) => {
      const t = (now - startTime) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particlesData.length; i++) {
        const p = particlesData[i];
        const px = ((p.x + t * p.speedX + 10) % 1) * w;
        const py = ((p.y - t * p.speedY + 10) % 1) * h;
        const pulse = 0.55 + 0.45 * Math.sin(t * 1.4 + p.phase);
        const radius = p.r * (Math.min(w, h) / 420);

        ctx.beginPath();
        ctx.arc(px, py, Math.max(1, radius), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 224, 160, ${(p.alpha * pulse).toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [particlesData, aspect, cleanMode]);

  // Sync currently displayed subtitle verse when audio advances
  useEffect(() => {
    if (track && track.surahId === meta.number && data?.ayahs.length) {
      const targetIdx = Math.max(0, Math.min(data.ayahs.length - 1, track.ayahNumber - 1));
      setAyahIndex(targetIdx);
    }
  }, [track, meta.number, data?.ayahs.length]);

  const activeAyah = data?.ayahs[ayahIndex] ?? null;
  const isThisSurahPlaying = isPlaying && track?.surahId === meta.number;

  const handlePlayToggle = () => {
    if (isThisSurahPlaying) {
      togglePlayPause();
    } else {
      playAyah(meta.number, ayahIndex + 1, true);
    }
  };

  const handlePrevAyah = () => {
    const next = Math.max(0, ayahIndex - 1);
    setAyahIndex(next);
    if (autoSwitchScenes) {
      setSceneIndex((prev) => (prev + SCENES.length - 1) % SCENES.length);
    }
    if (isThisSurahPlaying) {
      playAyah(meta.number, next + 1, true);
    }
  };

  const handleNextAyah = () => {
    const max = (data?.ayahs.length ?? 1) - 1;
    const next = Math.min(max, ayahIndex + 1);
    setAyahIndex(next);
    if (autoSwitchScenes) {
      setSceneIndex((prev) => (prev + 1) % SCENES.length);
    }
    if (isThisSurahPlaying) {
      playAyah(meta.number, next + 1, true);
    }
  };

  const getClipAyahs = (): AyahData[] => {
    const all = data?.ayahs ?? [];
    if (all.length === 0) return [];
    if (clipMode === 'single') {
      return [all[ayahIndex] || all[0]];
    }
    if (clipMode === 'three') {
      return all.slice(ayahIndex, ayahIndex + 3);
    }
    return all.slice(0, Math.min(7, all.length));
  };

  const handleExportVideo = async () => {
    if (isExporting) return;
    setExportError(null);

    const clipAyahs = getClipAyahs();
    if (clipAyahs.length === 0) {
      setExportError('Surah load hone ka intezar karein phir Download Video dabayein.');
      return;
    }

    const mimeType = pickSupportedMimeType();
    if (typeof MediaRecorder === 'undefined' || !mimeType) {
      setExportError(
        'Aapka browser direct video export support nahi karta. Chrome ya Edge use karein, ya "Hide UI & Record" button se screen record karein.'
      );
      return;
    }

    const testCanvas = document.createElement('canvas');
    if (typeof testCanvas.captureStream !== 'function') {
      setExportError(
        'Video stream capture available nahi hai. "Hide UI & Record" button se screen record kar lein.'
      );
      return;
    }

    setIsExporting(true);
    setExportProgress(0);
    setExportStatus('Scenes prepare ho rahe hain…');

    try {
      const W = aspect === '16:9' ? 1280 : 720;
      const H = aspect === '16:9' ? 720 : 1280;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');

      // Preload images (starting from current sceneIndex)
      const orderedScenes = [
        ...SCENES.slice(sceneIndex),
        ...SCENES.slice(0, sceneIndex),
      ];
      const loadedImgs = await Promise.all(orderedScenes.map((s) => loadImage(s.image)));

      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const secondsPerAyah = 8;
      const totalSeconds = clipAyahs.length * secondsPerAyah;
      const totalMs = totalSeconds * 1000;
      const exportParticles = createParticles(42);

      const stream = canvas.captureStream(30);
      const recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 4_500_000,
      });
      const chunks: Blob[] = [];
      let aborted = false;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const finishPromise = new Promise<Blob>((resolve) => {
        recorder.onstop = () => {
          resolve(new Blob(chunks, { type: mimeType }));
        };
      });

      let rafId = 0;
      const stopRecording = (cancel = false) => {
        if (cancel) aborted = true;
        window.cancelAnimationFrame(rafId);
        if (recorder.state !== 'inactive') {
          recorder.stop();
        }
        stream.getTracks().forEach((tr) => tr.stop());
      };

      stopExportRef.current = (cancel = false) => stopRecording(cancel);
      recorder.start(250);
      setExportStatus(`Recording animated clip (${totalSeconds}s)…`);

      const startTime = performance.now();

      const drawFrame = (now: number) => {
        const elapsed = Math.min(now - startTime, totalMs);
        const t = elapsed / 1000;
        const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
        setExportProgress(pct);

        // Background crossfading scenes (switch every 8s, 1.5s smooth crossfade)
        const sceneFloat = t / secondsPerAyah;
        const curIdx = Math.floor(sceneFloat) % loadedImgs.length;
        const nextIdx = (curIdx + 1) % loadedImgs.length;
        const frac = sceneFloat - Math.floor(sceneFloat);
        const fadeStart = 0.8;
        const crossAlpha =
          frac > fadeStart ? (frac - fadeStart) / (1 - fadeStart) : 0;

        ctx.fillStyle = '#050B09';
        ctx.fillRect(0, 0, W, H);

        drawCoverKenBurns(
          ctx,
          loadedImgs[curIdx],
          W,
          H,
          frac,
          1,
          curIdx % 2 === 0 ? 1 : -1
        );
        if (crossAlpha > 0.01) {
          drawCoverKenBurns(
            ctx,
            loadedImgs[nextIdx],
            W,
            H,
            Math.max(0, (frac - fadeStart) * 0.4),
            crossAlpha,
            nextIdx % 2 === 0 ? 1 : -1
          );
        }

        // Cinematic dark gradient scrim
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, 'rgba(6, 15, 13, 0.72)');
        grad.addColorStop(0.5, 'rgba(5, 13, 11, 0.56)');
        grad.addColorStop(1, 'rgba(4, 9, 8, 0.86)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Golden floating dust particles
        for (let i = 0; i < exportParticles.length; i++) {
          const p = exportParticles[i];
          const px = ((p.x + t * p.speedX + 10) % 1) * W;
          const py = ((p.y - t * p.speedY + 10) % 1) * H;
          const pulse = 0.55 + 0.45 * Math.sin(t * 1.4 + p.phase);
          ctx.beginPath();
          ctx.arc(px, py, p.r * (aspect === '16:9' ? 1.8 : 1.5), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(246, 224, 160, ${(p.alpha * pulse).toFixed(3)})`;
          ctx.fill();
        }

        // Ornamental inner gold border
        const pad = aspect === '16:9' ? 34 : 26;
        ctx.strokeStyle = 'rgba(229, 198, 126, 0.34)';
        ctx.lineWidth = 2;
        ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

        // Current Ayah & fade envelope
        const ayahIdxInClip = Math.min(
          clipAyahs.length - 1,
          Math.floor(t / secondsPerAyah)
        );
        const ayah = clipAyahs[ayahIdxInClip];
        const ayahFrac = (t % secondsPerAyah) / secondsPerAyah;
        const textAlpha =
          ayahFrac < 0.1
            ? ayahFrac / 0.1
            : ayahFrac > 0.9
            ? (1 - ayahFrac) / 0.1
            : 1;

        // Top Surah label
        ctx.save();
        ctx.textAlign = 'left';
        ctx.direction = 'ltr';
        ctx.fillStyle = '#E5C67E';
        ctx.font = `600 ${aspect === '16:9' ? 28 : 24}px "Scheherazade New", "Amiri", serif`;
        ctx.fillText(meta.name, pad + 26, pad + 48);
        ctx.fillStyle = 'rgba(243, 236, 224, 0.85)';
        ctx.font = `500 ${aspect === '16:9' ? 18 : 16}px "DM Sans", sans-serif`;
        ctx.fillText(
          `Surah ${meta.englishName} · ${meta.number}:${ayah.numberInSurah}`,
          pad + 26,
          pad + 76
        );
        if (showWatermark) {
          ctx.textAlign = 'right';
          ctx.fillStyle = 'rgba(229, 198, 126, 0.92)';
          ctx.font = `italic 600 ${aspect === '16:9' ? 32 : 28}px "Playfair Display", Georgia, serif`;
          ctx.fillText('Noor', W - pad - 26, pad + 52);
        }
        ctx.restore();

        // Center subtitles with soft shadow
        const maxTextW = W - (aspect === '16:9' ? 180 : 100);
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, textAlpha));
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.82)';
        ctx.shadowBlur = 16;

        const blocks: {
          lines: string[];
          font: string;
          color: string;
          lineHeight: number;
          dir: CanvasDirection;
          gapAfter: number;
        }[] = [];

        if (showArabic) {
          const arSize = Math.round((aspect === '16:9' ? 50 : 38) * fontScale);
          const font = `400 ${arSize}px "Scheherazade New", "Amiri", serif`;
          ctx.font = font;
          ctx.direction = 'rtl';
          blocks.push({
            lines: wrapCanvasText(ctx, ayah.arabic, maxTextW),
            font,
            color: '#F6E2AC',
            lineHeight: arSize * 1.85,
            dir: 'rtl',
            gapAfter: 24,
          });
        }
        if (showUrdu && ayah.urdu) {
          const urSize = Math.round((aspect === '16:9' ? 28 : 23) * fontScale);
          const font = `400 ${urSize}px "Noto Nastaliq Urdu", "Amiri", serif`;
          ctx.font = font;
          ctx.direction = 'rtl';
          blocks.push({
            lines: wrapCanvasText(ctx, ayah.urdu, maxTextW),
            font,
            color: '#FFFFFF',
            lineHeight: urSize * 2.05,
            dir: 'rtl',
            gapAfter: 20,
          });
        }
        if (showEnglish && ayah.english) {
          const enSize = Math.round((aspect === '16:9' ? 22 : 18) * fontScale);
          const font = `400 ${enSize}px "Playfair Display", Georgia, serif`;
          ctx.font = font;
          ctx.direction = 'ltr';
          blocks.push({
            lines: wrapCanvasText(ctx, ayah.english, maxTextW),
            font,
            color: 'rgba(232, 238, 234, 0.95)',
            lineHeight: enSize * 1.48,
            dir: 'ltr',
            gapAfter: 0,
          });
        }

        const totalBlockH = blocks.reduce(
          (acc, b, idx) =>
            acc + b.lines.length * b.lineHeight + (idx < blocks.length - 1 ? b.gapAfter : 0),
          0
        );
        let curY = H / 2 - totalBlockH / 2 + 16;

        for (const block of blocks) {
          ctx.font = block.font;
          ctx.fillStyle = block.color;
          ctx.direction = block.dir;
          for (const line of block.lines) {
            ctx.fillText(line, W / 2, curY + block.lineHeight / 2);
            curY += block.lineHeight;
          }
          curY += block.gapAfter;
        }
        ctx.restore();

        // Bottom gold progress bar
        const barW = W - (pad + 26) * 2;
        const barX = pad + 26;
        const barY = H - pad - 24;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.fillRect(barX, barY, barW, 5);
        ctx.fillStyle = '#E5C67E';
        ctx.fillRect(barX, barY, barW * (elapsed / totalMs), 5);

        if (elapsed >= totalMs) {
          stopRecording(false);
          return;
        }
        rafId = window.requestAnimationFrame(drawFrame);
      };

      rafId = window.requestAnimationFrame(drawFrame);
      const blob = await finishPromise;

      stopExportRef.current = null;
      if (!aborted && blob.size > 0) {
        const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `noor-surah-${meta.number}-${aspect.replace(':', 'x')}.${ext}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast(`Video downloaded (.${ext.toUpperCase()})!`);
      }
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : 'Video export failed. Try again.'
      );
    } finally {
      setIsExporting(false);
      setExportProgress(0);
      setExportStatus('');
      stopExportRef.current = null;
    }
  };

  const handleStopAndSave = (cancel = false) => {
    if (stopExportRef.current) {
      const fn = stopExportRef.current;
      stopExportRef.current = null;
      fn(cancel);
    }
  };

  const activeScene = SCENES[sceneIndex] ?? SCENES[0];
  const clipCountLabel =
    clipMode === 'single'
      ? '1 Ayat · 8s'
      : clipMode === 'three'
      ? `${Math.min(3, Math.max(1, (data?.ayahs.length ?? 1) - ayahIndex))} Ayats · ~${Math.min(3, Math.max(1, (data?.ayahs.length ?? 1) - ayahIndex)) * 8}s`
      : `${Math.min(7, data?.ayahs.length ?? 1)} Ayats · ~${Math.min(7, data?.ayahs.length ?? 1) * 8}s`;

  return (
    <main
      className={
        cleanMode
          ? 'fixed inset-0 z-50 flex items-center justify-center bg-[#040807] p-0'
          : 'mx-auto max-w-6xl px-4 py-6 sm:px-6'
      }
    >
      {/* Top Toolbar (Hidden during Clean Recording Mode) */}
      {!cleanMode && (
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E0E6E2] pb-4 dark:border-[#273430]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'surah', surahId: meta.number })}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Surah</span>
            </button>
            <div>
              <h1 className="font-display text-2xl font-semibold leading-tight text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
                Cinema Video Mode
              </h1>
              <p className="text-[11.5px] text-[#52625B] dark:text-[#9AA9A2]">
                Auto-changing Islamic scenes, live animation, and one-tap video download
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'youtube-ai' })}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1D6A5F]/35 bg-[#F1F7F4] px-3 text-xs font-medium text-[#1D6A5F] cursor-pointer dark:border-[#55A99B]/35 dark:bg-[#152621] dark:text-[#7AC6B9]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Noor AI</span>
            </button>

            <button
              type="button"
              onClick={() => setCleanMode(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DCE5DF] bg-[#FFFFFF] px-3 text-xs font-medium text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
            >
              <EyeOff className="h-3.5 w-3.5" />
              <span>Hide UI</span>
            </button>

            <button
              type="button"
              onClick={() => void handleExportVideo()}
              disabled={isExporting || loading || !data}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-semibold text-white hover:bg-[#155249] disabled:opacity-55 cursor-pointer dark:bg-[#2A7F72]"
            >
              {isExporting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>{isExporting ? `Exporting ${exportProgress}%` : 'Download Video'}</span>
            </button>
          </div>
        </header>
      )}

      {/* Cinema Animated Canvas Preview */}
      <div
        className={
          cleanMode
            ? 'flex h-full w-full items-center justify-center'
            : 'flex justify-center'
        }
      >
        <section
          onClick={() => {
            if (cleanMode) setCleanMode(false);
          }}
          title={cleanMode ? 'Tap anywhere to show controls' : undefined}
          className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#050B09] text-center text-[#F5EFE0] shadow-2xl ${
            cleanMode
              ? 'h-full w-full rounded-none'
              : aspect === '9:16'
              ? 'max-w-[390px] aspect-[9/16] rounded-3xl border border-[#D4B36A]/35'
              : 'max-w-5xl aspect-video rounded-2xl border border-[#D4B36A]/30'
          }`}
        >
          {/* Multi-Scene Crossfading Ken Burns Images */}
          {SCENES.map((scene, idx) => (
            <img
              key={scene.id}
              src={scene.image}
              alt=""
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out animate-cinema-kenburns ${
                idx === sceneIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* Cinematic Gradient Scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060F0D]/72 via-[#050D0B]/54 to-[#040908]/86" />

          {/* Live Floating Golden Dust Particle Canvas */}
          <canvas
            ref={previewParticlesRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Ornamental Gold Border Frame */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#E5C67E]/28 sm:inset-5" />

          {/* Top Surah Header Badge */}
          <div className="relative z-10 flex items-center justify-between px-6 pt-5 sm:px-9 sm:pt-7">
            <div className="text-left">
              <p className="font-arabic text-lg text-[#E5C67E] sm:text-2xl">
                {meta.name}
              </p>
              <p className="text-[11px] font-medium tracking-wide text-[#F3ECE0]/82 sm:text-xs">
                Surah {meta.englishName} · {meta.number}:
                {activeAyah ? activeAyah.numberInSurah : 1}
              </p>
            </div>
            {showWatermark && (
              <span className="font-wordmark text-xl font-semibold text-[#E5C67E]/90 sm:text-2xl">
                Noor
              </span>
            )}
          </div>

          {/* Center Synced Subtitles */}
          <div className="relative z-10 mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center px-6 py-4 sm:px-12">
            {loading ? (
              <div className="flex flex-col items-center gap-2 text-sm text-[#E5C67E]">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>Loading Surah {meta.englishName}…</span>
              </div>
            ) : error ? (
              <p className="text-sm text-[#F0D3B8]">{error}</p>
            ) : activeAyah ? (
              <div key={activeAyah.numberInSurah} className="w-full space-y-4 sm:space-y-5">
                {showArabic && (
                  <p
                    dir="rtl"
                    style={{
                      fontSize: `${(aspect === '9:16' ? 28 : 42) * fontScale}px`,
                      lineHeight: 2.05,
                    }}
                    className="break-words text-center font-arabic text-[#F6E2AC] drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)]"
                  >
                    {activeAyah.arabic}
                  </p>
                )}

                {showUrdu && activeAyah.urdu && (
                  <p
                    dir="rtl"
                    style={{
                      fontSize: `${(aspect === '9:16' ? 18 : 24) * fontScale}px`,
                      lineHeight: 1.95,
                    }}
                    className="break-words text-center font-urdu text-[#FFFFFF] drop-shadow-[0_2px_12px_rgba(0,0,0,0.88)]"
                  >
                    {activeAyah.urdu}
                  </p>
                )}

                {showEnglish && activeAyah.english && (
                  <p
                    style={{
                      fontSize: `${(aspect === '9:16' ? 13 : 18) * fontScale}px`,
                      lineHeight: 1.6,
                    }}
                    className="mx-auto max-w-3xl break-words font-display text-[#E8EEEA]/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.88)]"
                  >
                    {activeAyah.english}
                  </p>
                )}
              </div>
            ) : null}
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-10 px-6 pb-5 sm:px-9 sm:pb-7">
            <div className="flex items-center justify-between pb-1.5 text-[10px] text-[#E5C67E]/80">
              <span>{activeScene.label}</span>
              <span className="tabular-nums">
                {sceneIndex + 1} / {SCENES.length}
              </span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#E5C67E] transition-all duration-300"
                style={{
                  width: `${
                    data?.ayahs.length
                      ? Math.round(((ayahIndex + 1) / data.ayahs.length) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>
            {cleanMode && (
              <p className="mt-2 text-[10px] text-white/45">
                Tap screen anytime to exit clean recording view
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Live Video Export Status Banner */}
      {!cleanMode && (isExporting || exportError) && (
        <div
          className={`mx-auto mt-4 flex max-w-5xl flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-xs ${
            exportError
              ? 'border-[#C66B6B]/40 bg-[#FDF2F2] text-[#7F2323] dark:border-[#C66B6B]/30 dark:bg-[#2B1717] dark:text-[#F0B4B4]'
              : 'border-[#1D6A5F]/35 bg-[#F1F7F4] text-[#174A43] dark:border-[#55A99B]/35 dark:bg-[#13241F] dark:text-[#86D1C3]'
          }`}
        >
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="font-semibold">
              {exportError || exportStatus}
            </p>
            {isExporting && (
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#1D6A5F]/15 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-[#1D6A5F] transition-all duration-150 dark:bg-[#65BBA9]"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
            )}
          </div>
          {isExporting && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => handleStopAndSave(false)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3 font-medium text-white cursor-pointer dark:bg-[#2A7F72]"
              >
                <Download className="h-3 w-3" />
                <span>Stop &amp; Save</span>
              </button>
              <button
                type="button"
                onClick={() => handleStopAndSave(true)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#1D6A5F]/40 bg-white px-3 font-medium text-[#1D6A5F] cursor-pointer dark:bg-[#121D19] dark:text-[#86D1C3]"
              >
                <Square className="h-3 w-3" />
                <span>Cancel</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Studio Controls Panel */}
      {!cleanMode && (
        <section className="mx-auto mt-5 max-w-5xl rounded-2xl border border-[#DCE5DF] bg-[#FFFFFF] p-4 sm:p-5 dark:border-[#26342F] dark:bg-[#141C19]">
          {/* Playback Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EE] pb-4 dark:border-[#222E2A]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevAyah}
                disabled={ayahIndex <= 0}
                aria-label="Previous Ayat"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E0E6E2] text-[#17211D] disabled:opacity-40 cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>

              <button
                type="button"
                onClick={handlePlayToggle}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1D6A5F] px-5 text-xs font-semibold text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
              >
                {isThisSurahPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
                <span>
                  {isThisSurahPlaying ? 'Pause Recitation' : 'Play Synced Surah'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleNextAyah}
                disabled={!data || ayahIndex >= data.ayahs.length - 1}
                aria-label="Next Ayat"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E0E6E2] text-[#17211D] disabled:opacity-40 cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC]"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>

              <span className="ml-1 text-xs font-medium text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                Ayat {ayahIndex + 1} / {data?.ayahs.length ?? meta.numberOfAyahs}
              </span>
            </div>

            {/* Aspect Switch (16:9 Long vs 9:16 Short) */}
            <div className="flex items-center gap-1.5 rounded-xl bg-[#EEF3F0] p-1 dark:bg-[#1A2521]">
              <button
                type="button"
                onClick={() => setAspect('16:9')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  aspect === '16:9'
                    ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-xs dark:bg-[#121A17] dark:text-[#74C5B6]'
                    : 'text-[#52625B] dark:text-[#9AA9A2]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>16:9 YouTube</span>
              </button>
              <button
                type="button"
                onClick={() => setAspect('9:16')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  aspect === '9:16'
                    ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-xs dark:bg-[#121A17] dark:text-[#74C5B6]'
                    : 'text-[#52625B] dark:text-[#9AA9A2]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>9:16 Shorts</span>
              </button>
            </div>
          </div>

          {/* Selectors Grid */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#52625B] dark:text-[#9AA9A2]">
                Surah
              </label>
              <select
                value={meta.number}
                onChange={(e) =>
                  navigate({ page: 'cinema', surahId: Number(e.target.value) })
                }
                className="mt-1 h-10 w-full rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] px-2.5 text-xs font-medium text-[#17211D] dark:border-[#2B3A35] dark:bg-[#101715] dark:text-[#EAF0EC]"
              >
                {SURAHS.map((s) => (
                  <option key={s.number} value={s.number}>
                    {s.number}. {s.englishName} ({s.urduName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#52625B] dark:text-[#9AA9A2]">
                Qari / Reciter
              </label>
              <select
                value={settings.reciterId}
                onChange={(e) => updateSettings({ reciterId: e.target.value })}
                className="mt-1 h-10 w-full rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] px-2.5 text-xs font-medium text-[#17211D] dark:border-[#2B3A35] dark:bg-[#101715] dark:text-[#EAF0EC]"
              >
                {RECITERS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#52625B] dark:text-[#9AA9A2]">
                Audio Language
              </label>
              <select
                value={settings.audioMode}
                onChange={(e) =>
                  updateSettings({
                    audioMode: e.target.value as 'arabic' | 'urdu' | 'both',
                  })
                }
                className="mt-1 h-10 w-full rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] px-2.5 text-xs font-medium text-[#17211D] dark:border-[#2B3A35] dark:bg-[#101715] dark:text-[#EAF0EC]"
              >
                <option value="arabic">Arabic Only</option>
                <option value="both">Arabic + Urdu</option>
                <option value="urdu">Urdu Translation Only</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#52625B] dark:text-[#9AA9A2]">
                Video Download Length
              </label>
              <select
                value={clipMode}
                onChange={(e) => setClipMode(e.target.value as ClipMode)}
                className="mt-1 h-10 w-full rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] px-2.5 text-xs font-medium text-[#17211D] dark:border-[#2B3A35] dark:bg-[#101715] dark:text-[#EAF0EC]"
              >
                <option value="single">Current Ayat (8s)</option>
                <option value="three">Next 3 Ayats (~24s)</option>
                <option value="full">Short Surah (up to 7 Ayats)</option>
              </select>
            </div>
          </div>

          {/* 7 Auto-Rotating Scene Picker Thumbnails */}
          <div className="mt-4 border-t border-[#EDF1EE] pt-4 dark:border-[#222E2A]">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#52625B] dark:text-[#9AA9A2]">
                Animated Scenes ({SCENES.length} Pictures)
              </span>
              <button
                type="button"
                onClick={() => setAutoSwitchScenes((v) => !v)}
                className={`inline-flex h-7 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium cursor-pointer ${
                  autoSwitchScenes
                    ? 'border-[#1D6A5F] bg-[#1D6A5F]/10 text-[#1D6A5F] dark:border-[#55A99B] dark:text-[#7AC6B9]'
                    : 'border-[#DCE5DF] text-[#52625B] dark:border-[#273430] dark:text-[#9AA9A2]'
                }`}
              >
                <RefreshCw className="h-3 w-3" />
                <span>
                  {autoSwitchScenes ? 'Auto-Switch ON (8s)' : 'Auto-Switch OFF'}
                </span>
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {SCENES.map((scene, idx) => {
                const selected = idx === sceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIndex(idx)}
                    className={`group relative overflow-hidden rounded-xl border text-left cursor-pointer ${
                      selected
                        ? 'border-[#1D6A5F] ring-2 ring-[#1D6A5F]/35 dark:border-[#65BBA9]'
                        : 'border-[#DCE5DF] opacity-80 hover:opacity-100 dark:border-[#273430]'
                    }`}
                  >
                    <img
                      src={scene.image}
                      alt={scene.label}
                      className="h-12 w-full object-cover"
                    />
                    <span className="block truncate bg-[#0C1412]/80 px-1.5 py-0.5 text-[9.5px] font-medium text-[#F5EFE0]">
                      {scene.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtitle Toggles + Text Size + Download Action */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF1EE] pt-4 dark:border-[#222E2A]">
            <div className="flex flex-wrap items-center gap-2">
              {[
                {
                  label: 'Arabic',
                  active: showArabic,
                  toggle: () => setShowArabic((v) => !v),
                },
                {
                  label: 'Urdu',
                  active: showUrdu,
                  toggle: () => setShowUrdu((v) => !v),
                },
                {
                  label: 'English',
                  active: showEnglish,
                  toggle: () => setShowEnglish((v) => !v),
                },
                {
                  label: 'Noor Logo',
                  active: showWatermark,
                  toggle: () => setShowWatermark((v) => !v),
                },
              ].map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={t.toggle}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium cursor-pointer ${
                    t.active
                      ? 'border-[#1D6A5F] bg-[#1D6A5F]/10 text-[#1D6A5F] dark:border-[#55A99B] dark:text-[#7AC6B9]'
                      : 'border-[#E0E6E2] text-[#6A7972] dark:border-[#273430] dark:text-[#899992]'
                  }`}
                >
                  {t.active ? (
                    <Eye className="h-3 w-3" />
                  ) : (
                    <EyeOff className="h-3 w-3" />
                  )}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
                <span>Text Size</span>
                <input
                  type="range"
                  min={0.75}
                  max={1.35}
                  step={0.05}
                  value={fontScale}
                  onChange={(e) => setFontScale(Number(e.target.value))}
                  className="w-24 accent-[#1D6A5F]"
                />
              </div>

              <button
                type="button"
                onClick={() => void handleExportVideo()}
                disabled={isExporting || loading || !data}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#9A7D43] px-4 text-xs font-semibold text-white hover:bg-[#826835] disabled:opacity-55 cursor-pointer"
              >
                {isExporting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                <span>Download ({clipCountLabel})</span>
              </button>
            </div>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-[#62736C] dark:text-[#8E9F98]">
            Downloaded video mein animated auto-changing Islamic pictures, floating golden dust,
            aur synced subtitles honge (visual-only HD clip). Voiceover ke liye Surah page se Full
            Surah MP3 download kar ke CapCut ya InShot mein laga sakte hain.
          </p>
        </section>
      )}
    </main>
  );
};
