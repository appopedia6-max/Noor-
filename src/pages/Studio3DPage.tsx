import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Download,
  Film,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  Pause,
  Play,
  Redo2,
  RotateCcw,
  Shapes,
  Sparkles,
  Type,
  Undo2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASPECT_PRESETS, STUDIO_TEMPLATES, cloneScene, nextLayerId } from '../components/studio/studioAssets';
import { getCanvasSize, renderStudioScene, type LayerBounds } from '../components/studio/studioRenderer';
import {
  AnimatePanel,
  AyatPanel,
  BackgroundPanel,
  LayersPanel,
  StickersPanel,
  TemplatesPanel,
  TextAnd3DPanel,
  type StudioTab,
} from '../components/studio/StudioPanels';
import type { StudioLayer, StudioScene, StudioTemplate } from '../components/studio/studioTypes';

const TOOL_TABS: {
  id: StudioTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'animate', label: 'Animate', icon: Sparkles },
  { id: 'ayat', label: 'Ayat', icon: BookOpen },
  { id: 'text', label: 'Text 3D', icon: Type },
  { id: 'background', label: 'BG & FX', icon: ImageIcon },
  { id: 'stickers', label: 'Stickers', icon: Shapes },
  { id: 'templates', label: 'Presets', icon: LayoutTemplate },
  { id: 'layers', label: 'Layers', icon: Layers },
];

const TRACK_COLORS = [
  'bg-[#1D6A5F]/85 border-[#55D6BE]/50',
  'bg-[#9A7D43]/85 border-[#E8C97E]/50',
  'bg-[#2D5E7E]/85 border-[#7EC4E8]/50',
  'bg-[#6B3E5E]/85 border-[#E0A4CF]/50',
  'bg-[#3F5C3F]/85 border-[#9CD69C]/50',
];

export const Studio3DPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boundsRef = useRef<LayerBounds[]>([]);
  const rafRef = useRef<number | null>(null);
  const animStartRef = useRef<number>(0);

  const [scene, setScene] = useState<StudioScene>(() => cloneScene(STUDIO_TEMPLATES[0].scene));
  const [history, setHistory] = useState<StudioScene[]>([]);
  const [future, setFuture] = useState<StudioScene[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(
    () => STUDIO_TEMPLATES[0].scene.layers[1]?.id ?? null
  );
  const [activeTab, setActiveTab] = useState<StudioTab>('animate');
  const [isPlaying, setIsPlaying] = useState(true);
  const [timelineSec, setTimelineSec] = useState(0);
  const [exportingVideo, setExportingVideo] = useState(false);
  const [assetTick, setAssetTick] = useState(0);

  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const pushHistory = useCallback((snapshot: StudioScene) => {
    setHistory((h) => [...h.slice(-18), cloneScene(snapshot)]);
    setFuture([]);
  }, []);

  const updateScene = useCallback(
    (updater: (prev: StudioScene) => StudioScene, commitHistory = false) => {
      setScene((prev) => {
        if (commitHistory) pushHistory(prev);
        return updater(prev);
      });
    },
    [pushHistory]
  );

  const updateLayer = useCallback((id: string, patch: Partial<StudioLayer>) => {
    setScene((prev) => ({
      ...prev,
      layers: prev.layers.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }));
  }, []);

  const handleApplyTemplate = (tpl: StudioTemplate) => {
    pushHistory(scene);
    const cloned = cloneScene(tpl.scene);
    setScene(cloned);
    setSelectedId(cloned.layers.find((l) => l.kind === 'text')?.id ?? cloned.layers[0]?.id ?? null);
    animStartRef.current = performance.now();
    setTimelineSec(0);
    setIsPlaying(true);
    showToast(`Applied ${tpl.name}`);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setFuture((f) => [cloneScene(scene), ...f.slice(0, 18)]);
    setScene(prev);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setHistory((h) => [...h.slice(-18), cloneScene(scene)]);
    setScene(next);
  };

  const handleAddLayer = (layer: StudioLayer) => {
    pushHistory(scene);
    setScene((prev) => ({ ...prev, layers: [...prev.layers, layer] }));
    setSelectedId(layer.id);
    showToast(`${layer.name} added`);
  };

  const handleDeleteLayer = (id: string) => {
    pushHistory(scene);
    setScene((prev) => ({ ...prev, layers: prev.layers.filter((l) => l.id !== id) }));
    if (selectedId === id) setSelectedId(null);
  };

  const handleDuplicateLayer = (id: string) => {
    const src = scene.layers.find((l) => l.id === id);
    if (!src) return;
    pushHistory(scene);
    const copy: StudioLayer = {
      ...JSON.parse(JSON.stringify(src)),
      id: nextLayerId('dup'),
      name: `${src.name} Copy`,
      x: Math.min(0.92, src.x + 0.03),
      y: Math.min(0.92, src.y + 0.03),
    };
    setScene((prev) => ({ ...prev, layers: [...prev.layers, copy] }));
    setSelectedId(copy.id);
  };

  const handleMoveLayer = (id: string, dir: 'up' | 'down') => {
    setScene((prev) => {
      const idx = prev.layers.findIndex((l) => l.id === id);
      if (idx === -1) return prev;
      const target = dir === 'up' ? idx + 1 : idx - 1;
      if (target < 0 || target >= prev.layers.length) return prev;
      const arr = [...prev.layers];
      const [item] = arr.splice(idx, 1);
      arr.splice(target, 0, item);
      return { ...prev, layers: arr };
    });
  };

  const handleReplay = useCallback(() => {
    animStartRef.current = performance.now();
    setTimelineSec(0);
    setIsPlaying(true);
  }, []);

  // Main live render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { width, height } = getCanvasSize(scene.aspect);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrameAt = (sec: number) => {
      boundsRef.current = renderStudioScene(ctx, scene, {
        timeSec: sec,
        animate: isPlaying || sec > 0,
        selectedLayerId: exportingVideo ? null : selectedId,
        onAssetLoad: () => setAssetTick((t) => t + 1),
      });
    };

    if (!isPlaying) {
      drawFrameAt(timelineSec);
      return;
    }

    if (!animStartRef.current) animStartRef.current = performance.now();

    const loop = (now: number) => {
      const elapsed = ((now - animStartRef.current) / 1000) % scene.duration;
      setTimelineSec(elapsed);
      drawFrameAt(elapsed);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, selectedId, isPlaying, assetTick, exportingVideo]);

  // Scrub redraw when paused
  useEffect(() => {
    if (isPlaying) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    boundsRef.current = renderStudioScene(ctx, scene, {
      timeSec: timelineSec,
      animate: timelineSec > 0,
      selectedLayerId: exportingVideo ? null : selectedId,
      onAssetLoad: () => setAssetTick((t) => t + 1),
    });
  }, [timelineSec, isPlaying, scene, selectedId, exportingVideo]);

  const getCanvasPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      px: ((e.clientX - rect.left) / rect.width) * canvas.width,
      py: ((e.clientY - rect.top) / rect.height) * canvas.height,
      nx: (e.clientX - rect.left) / rect.width,
      ny: (e.clientY - rect.top) / rect.height,
    };
  };

  const onCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getCanvasPointer(e);
    if (!pt) return;
    const hit = [...boundsRef.current].reverse().find(
      (b) => pt.px >= b.x - 10 && pt.px <= b.x + b.w + 10 && pt.py >= b.y - 10 && pt.py <= b.y + b.h + 10
    );
    if (!hit) {
      setSelectedId(null);
      return;
    }
    const layer = scene.layers.find((l) => l.id === hit.id);
    if (!layer) return;
    setSelectedId(layer.id);
    if (layer.locked) return;
    pushHistory(scene);
    dragRef.current = {
      id: layer.id,
      startX: pt.nx,
      startY: pt.ny,
      origX: layer.x,
      origY: layer.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const pt = getCanvasPointer(e);
    if (!pt) return;
    updateLayer(d.id, {
      x: Math.max(0.05, Math.min(0.95, d.origX + (pt.nx - d.startX))),
      y: Math.max(0.05, Math.min(0.95, d.origY + (pt.ny - d.startY))),
    });
  };

  const onCanvasPointerUp = () => {
    dragRef.current = null;
  };

  const handleDownloadPng = () => {
    const { width, height } = getCanvasSize(scene.aspect);
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const ctx = off.getContext('2d');
    if (!ctx) return;
    renderStudioScene(ctx, scene, { timeSec: scene.duration, animate: false, selectedLayerId: null });
    const a = document.createElement('a');
    a.href = off.toDataURL('image/png');
    a.download = `noor-3d-studio-${scene.aspect}-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('HD 3D PNG saved!');
  };

  const handleExportVideo = async () => {
    if (exportingVideo) return;
    const { width, height } = getCanvasSize(scene.aspect);
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const ctx = off.getContext('2d');
    if (!ctx || typeof off.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      showToast('Video export not supported in this browser — use PNG');
      return;
    }

    setExportingVideo(true);
    showToast(`Recording ${scene.duration}s video…`);
    try {
      const stream = off.captureStream(30);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_000_000 });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        const url = URL.createObjectURL(new Blob(chunks, { type: mimeType }));
        const a = document.createElement('a');
        a.href = url;
        a.download = `noor-3d-video-${scene.aspect}-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        setExportingVideo(false);
        showToast('Animated video downloaded!');
      };

      recorder.start();
      const start = performance.now();
      const totalMs = scene.duration * 1000;
      const tick = () => {
        const elapsedMs = performance.now() - start;
        renderStudioScene(ctx, scene, {
          timeSec: Math.min(scene.duration, elapsedMs / 1000),
          animate: true,
          selectedLayerId: null,
        });
        if (elapsedMs < totalMs) requestAnimationFrame(tick);
        else recorder.stop();
      };
      requestAnimationFrame(tick);
    } catch {
      setExportingVideo(false);
      showToast('Could not record video — try PNG instead');
    }
  };

  const panelProps = {
    scene,
    selectedId,
    onSelect: setSelectedId,
    onApplyTemplate: handleApplyTemplate,
    onUpdateScene: updateScene,
    onUpdateLayer: updateLayer,
    onAddLayer: handleAddLayer,
    onDeleteLayer: handleDeleteLayer,
    onDuplicateLayer: handleDuplicateLayer,
    onMoveLayer: handleMoveLayer,
    onReplay: handleReplay,
    onToast: showToast,
  };

  const playheadPct = scene.duration > 0 ? Math.min(100, (timelineSec / scene.duration) * 100) : 0;

  return (
    <div className="dark flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0B0F0E] text-[#EAF0EC]">
      {/* CapCut-Style Compact Top Bar */}
      <header className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-[#1D2824] bg-[#101614] px-2.5 sm:px-4">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            aria-label="Back to Noor"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1A2420] text-[#DCE6E2] hover:bg-[#24322D] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="hidden sm:inline font-display text-sm font-semibold whitespace-nowrap">
            3D Studio
          </span>
          <div className="flex rounded-lg bg-[#18221E] p-0.5">
            {ASPECT_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => updateScene((prev) => ({ ...prev, aspect: p.id }), true)}
                className={`rounded px-2 py-1 text-[10.5px] font-semibold cursor-pointer whitespace-nowrap ${
                  scene.aspect === p.id ? 'bg-[#1D6A5F] text-white' : 'text-[#8FA099]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Undo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#18221E] text-[#DCE6E2] disabled:opacity-35 cursor-pointer"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={future.length === 0}
            aria-label="Redo"
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#18221E] text-[#DCE6E2] disabled:opacity-35 cursor-pointer"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleExportVideo}
            disabled={exportingVideo}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#9A7D43] px-2.5 text-[11px] font-semibold text-white hover:opacity-90 disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            <Film className="h-3.5 w-3.5" />
            <span>{exportingVideo ? 'Rec…' : 'Video'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#1D6A5F] px-2.5 text-[11px] font-semibold text-white hover:bg-[#155249] cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            <span>PNG</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace — Live Monitor NEVER Scrolls Away! */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Left / Top: Always-Visible Live 3D Monitor + CapCut Multi-Track Timeline */}
        <div className="flex min-h-0 flex-col bg-[#090D0C] lg:flex-1">
          {/* Live 3D Monitor */}
          <div className="relative flex h-[36dvh] shrink-0 items-center justify-center overflow-hidden p-2.5 sm:p-4 lg:h-auto lg:flex-1">
            <div
              className="flex h-full w-full items-center justify-center"
              style={{ perspective: '1200px' }}
            >
              <div
                className="flex max-h-full max-w-full items-center justify-center transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${scene.stageTiltX}deg) rotateY(${scene.stageTiltY}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <canvas
                  ref={canvasRef}
                  onPointerDown={onCanvasPointerDown}
                  onPointerMove={onCanvasPointerMove}
                  onPointerUp={onCanvasPointerUp}
                  onPointerCancel={onCanvasPointerUp}
                  className={`block cursor-move touch-none rounded-lg shadow-[0_18px_50px_rgba(0,0,0,0.65)] ${
                    scene.aspect === 'story'
                      ? 'h-[33dvh] lg:h-[62dvh] w-auto aspect-[9/16]'
                      : scene.aspect === 'portrait'
                        ? 'h-[33dvh] lg:h-[62dvh] w-auto aspect-[4/5]'
                        : scene.aspect === 'landscape'
                          ? 'w-full max-w-[92vw] lg:max-w-[760px] max-h-[32dvh] lg:max-h-[60dvh] aspect-video'
                          : 'h-[33dvh] lg:h-[60dvh] w-auto aspect-square'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* CapCut Playbar + Compact Multi-Track Layer Timeline */}
          <div className="shrink-0 border-t border-[#1C2622] bg-[#101614] px-3 py-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (!isPlaying) animStartRef.current = performance.now() - timelineSec * 1000;
                  setIsPlaying((v) => !v);
                }}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1D6A5F] text-white cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay animation"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A2420] text-[#CBD6D1] hover:bg-[#24322D] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <input
                type="range"
                min={0}
                max={scene.duration}
                step={0.05}
                value={timelineSec}
                onChange={(e) => {
                  setIsPlaying(false);
                  setTimelineSec(Number(e.target.value));
                }}
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[#24322D] accent-[#55C6B1]"
              />
              <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-[#8FA099]">
                {timelineSec.toFixed(1)}s / {scene.duration}s
              </span>
            </div>

            {/* Interactive CapCut Track Bars (tap any layer bar to select & edit live) */}
            <div className="relative mt-2 max-h-[82px] space-y-1 overflow-y-auto pr-1 lg:max-h-[118px]">
              {/* Playhead vertical marker */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 z-10 w-[1.5px] bg-white/85"
                style={{ left: `${playheadPct}%` }}
              />
              {scene.layers.map((l, idx) => {
                const startPct = Math.min(92, ((l.animation.delay || 0) / scene.duration) * 100);
                const widthPct = Math.max(12, Math.min(100 - startPct, ((l.animation.duration || 0.8) / scene.duration) * 100));
                const active = selectedId === l.id;
                const colorClass = TRACK_COLORS[idx % TRACK_COLORS.length];
                return (
                  <div key={l.id} className="relative h-5 w-full rounded bg-[#16201D]">
                    <button
                      type="button"
                      onClick={() => setSelectedId(l.id)}
                      style={{ left: `${startPct}%`, width: `${widthPct}%` }}
                      className={`absolute top-0 bottom-0 flex items-center overflow-hidden rounded border px-1.5 text-[9.5px] font-medium text-white cursor-pointer ${colorClass} ${
                        active ? 'ring-1 ring-white' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <span className="truncate">{l.name}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right (Desktop) / Bottom (Mobile): Live Always-Visible Editing Controls */}
        <aside className="flex min-h-0 flex-1 flex-col border-t border-[#1D2824] bg-[#101614] lg:w-[390px] lg:flex-none lg:border-l lg:border-t-0">
          {/* Desktop Top Inspector Tabs */}
          <nav className="hidden lg:grid grid-cols-7 border-b border-[#1D2824] bg-[#0E1412] p-1 gap-0.5">
            {TOOL_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-2 text-[9.5px] font-medium cursor-pointer transition-colors ${
                    active ? 'bg-[#1D6A5F]/30 text-[#7AD3C3]' : 'text-[#8FA099] hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                  <span className="truncate max-w-full">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Scrollable Live Inspector Panel */}
          <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
            {activeTab === 'templates' && <TemplatesPanel {...panelProps} />}
            {activeTab === 'ayat' && <AyatPanel {...panelProps} />}
            {activeTab === 'text' && <TextAnd3DPanel {...panelProps} />}
            {activeTab === 'background' && <BackgroundPanel {...panelProps} />}
            {activeTab === 'stickers' && <StickersPanel {...panelProps} />}
            {activeTab === 'animate' && <AnimatePanel {...panelProps} />}
            {activeTab === 'layers' && <LayersPanel {...panelProps} />}
          </div>

          {/* Mobile Fixed Bottom CapCut Tool Bar */}
          <nav
            aria-label="Studio tools"
            className="flex shrink-0 items-center justify-between gap-0.5 overflow-x-auto border-t border-[#1D2824] bg-[#0C1210] px-1 py-1 pb-safe lg:hidden"
          >
            {TOOL_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-w-[54px] flex-1 flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[10px] font-medium cursor-pointer ${
                    active ? 'bg-[#1D6A5F]/25 text-[#7AD3C3]' : 'text-[#8FA099]'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>
      </div>
    </div>
  );
};
