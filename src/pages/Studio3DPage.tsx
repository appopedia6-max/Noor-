import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Download,
  Film,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  Pause,
  Play,
  Redo2,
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
  { id: 'templates', label: 'Templates', icon: LayoutTemplate },
  { id: 'ayat', label: 'Ayat', icon: BookOpen },
  { id: 'text', label: 'Text & 3D', icon: Type },
  { id: 'background', label: 'BG & FX', icon: ImageIcon },
  { id: 'stickers', label: 'Stickers', icon: Shapes },
  { id: 'animate', label: 'Animate', icon: Sparkles },
  { id: 'layers', label: 'Layers', icon: Layers },
];

export const Studio3DPage: React.FC = () => {
  const { showToast } = useApp();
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
  const [activeTab, setActiveTab] = useState<StudioTab>('ayat');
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

  const updateLayer = useCallback(
    (id: string, patch: Partial<StudioLayer>) => {
      setScene((prev) => ({
        ...prev,
        layers: prev.layers.map((l) => (l.id === id ? { ...l, ...patch } : l)),
      }));
    },
    []
  );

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

  // Main render loop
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

  // Re-render when scrubbing paused timeline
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

  // Pointer drag-and-move directly on canvas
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
    const nextX = Math.max(0.05, Math.min(0.95, d.origX + (pt.nx - d.startX)));
    const nextY = Math.max(0.05, Math.min(0.95, d.origY + (pt.ny - d.startY)));
    updateLayer(d.id, { x: nextX, y: nextY });
  };

  const onCanvasPointerUp = () => {
    dragRef.current = null;
  };

  // Export crisp HD PNG (without selection box)
  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { width, height } = getCanvasSize(scene.aspect);
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const ctx = off.getContext('2d');
    if (!ctx) return;
    renderStudioScene(ctx, scene, { timeSec: scene.duration, animate: false, selectedLayerId: null });
    const url = off.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `noor-3d-studio-${scene.aspect}-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('HD 3D PNG downloaded!');
  };

  // Export real animated video (WebM) with MS Word-style animations & particles
  const handleExportVideo = async () => {
    if (exportingVideo) return;
    const { width, height } = getCanvasSize(scene.aspect);
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const ctx = off.getContext('2d');
    if (!ctx || typeof off.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      showToast('Video recording is not supported in this browser — use Save PNG');
      return;
    }

    setExportingVideo(true);
    showToast(`Recording ${scene.duration}s animated video…`);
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
        const blob = new Blob(chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `noor-3d-animated-${scene.aspect}-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        setExportingVideo(false);
        showToast('Animated video exported!');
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
        if (elapsedMs < totalMs) {
          requestAnimationFrame(tick);
        } else {
          recorder.stop();
        }
      };
      requestAnimationFrame(tick);
    } catch {
      setExportingVideo(false);
      showToast('Could not export video — try Save PNG instead');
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

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-[#F4F6F3] dark:bg-[#0A0F0E]">
      {/* Studio Top Toolbar */}
      <div className="border-b border-[#DCE4DE] bg-[#FFFFFF] px-3 py-2 sm:px-5 dark:border-[#1E2A26] dark:bg-[#111916]">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-lg font-semibold text-[#17211D] whitespace-nowrap dark:text-[#EAF0EC]">
              3D Ayat Studio
            </h1>
            <div className="inline-flex rounded-lg bg-[#EEF1EC] p-0.5 dark:bg-[#18221E]">
              {ASPECT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => updateScene((prev) => ({ ...prev, aspect: p.id }), true)}
                  title={p.sub}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                    scene.aspect === p.id
                      ? 'bg-[#FFFFFF] text-[#14201B] shadow-xs dark:bg-[#24342E] dark:text-[#F0F5F2]'
                      : 'text-[#5B6B64] dark:text-[#9AA9A2]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0}
              title="Undo"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE4DE] text-[#17211D] hover:bg-[#F1F4F1] disabled:opacity-40 cursor-pointer dark:border-[#26352F] dark:text-[#EAF0EC]"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={future.length === 0}
              title="Redo"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE4DE] text-[#17211D] hover:bg-[#F1F4F1] disabled:opacity-40 cursor-pointer dark:border-[#26352F] dark:text-[#EAF0EC]"
            >
              <Redo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (!isPlaying) animStartRef.current = performance.now() - timelineSec * 1000;
                setIsPlaying((v) => !v);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DCE4DE] px-3 text-xs font-medium text-[#17211D] hover:bg-[#F1F4F1] cursor-pointer whitespace-nowrap dark:border-[#26352F] dark:text-[#EAF0EC]"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={handleExportVideo}
              disabled={exportingVideo}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#9A7D43]/60 bg-[#FAF4E8] px-3 text-xs font-semibold text-[#6E5423] hover:bg-[#F2E6CC] disabled:opacity-50 cursor-pointer whitespace-nowrap dark:border-[#B6944D]/50 dark:bg-[#272013] dark:text-[#E7CA84]"
            >
              <Film className="h-3.5 w-3.5" />
              <span>{exportingVideo ? 'Recording…' : 'Video'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-semibold text-white hover:bg-[#155249] cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save PNG</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main PicsArt-Style 3-Zone Editor Body */}
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 gap-0 lg:grid-cols-[84px_340px_1fr]">
        {/* Left Tool Rail */}
        <aside className="flex flex-row gap-1 overflow-x-auto border-b border-[#DCE4DE] bg-[#FFFFFF] p-1.5 lg:flex-col lg:overflow-x-visible lg:border-r lg:border-b-0 lg:p-2 dark:border-[#1E2A26] dark:bg-[#111916]">
          {TOOL_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl px-3 py-2 text-[10.5px] font-medium transition-colors cursor-pointer lg:w-full lg:px-1.5 lg:py-2.5 ${
                  active
                    ? 'bg-[#EEF6F3] text-[#154F47] dark:bg-[#192B25] dark:text-[#84D1C2]'
                    : 'text-[#52625B] hover:bg-[#F2F5F3] dark:text-[#9AA9A2] dark:hover:bg-[#18221E]'
                }`}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Inspector Drawer */}
        <section className="order-3 max-h-[54vh] overflow-y-auto border-t border-[#DCE4DE] bg-[#FFFFFF] p-4 lg:order-2 lg:max-h-[calc(100vh-8rem)] lg:border-r lg:border-t-0 dark:border-[#1E2A26] dark:bg-[#111916]">
          {activeTab === 'templates' && <TemplatesPanel {...panelProps} />}
          {activeTab === 'ayat' && <AyatPanel {...panelProps} />}
          {activeTab === 'text' && <TextAnd3DPanel {...panelProps} />}
          {activeTab === 'background' && <BackgroundPanel {...panelProps} />}
          {activeTab === 'stickers' && <StickersPanel {...panelProps} />}
          {activeTab === 'animate' && <AnimatePanel {...panelProps} />}
          {activeTab === 'layers' && <LayersPanel {...panelProps} />}
        </section>

        {/* Interactive 3D Canvas Stage */}
        <main className="order-2 flex flex-col items-center justify-center p-4 sm:p-8 lg:order-3">
          <div
            className="flex w-full items-center justify-center"
            style={{ perspective: '1300px' }}
          >
            <div
              className="transition-transform duration-300 ease-out"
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
                className={`block cursor-move touch-none rounded-xl shadow-[0_28px_70px_rgba(0,0,0,0.32)] ${
                  scene.aspect === 'story'
                    ? 'max-h-[64vh] w-auto max-w-[90vw] aspect-[9/16]'
                    : scene.aspect === 'portrait'
                      ? 'max-h-[64vh] w-auto max-w-[90vw] aspect-[4/5]'
                      : scene.aspect === 'landscape'
                        ? 'max-w-[92vw] lg:max-w-[780px] w-full aspect-video'
                        : 'max-h-[64vh] w-auto max-w-[90vw] aspect-square'
                }`}
              />
            </div>
          </div>

          {/* Animation Timeline Scrubber Bar */}
          <div className="mt-5 flex w-full max-w-md items-center gap-3 rounded-xl border border-[#DCE4DE] bg-[#FFFFFF] px-3.5 py-2 dark:border-[#22302B] dark:bg-[#121B18]">
            <button
              type="button"
              onClick={handleReplay}
              className="text-[11px] font-semibold text-[#1D6A5F] hover:underline whitespace-nowrap cursor-pointer dark:text-[#6CC0B1]"
            >
              Replay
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
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[#DCE4DE] accent-[#1D6A5F] dark:bg-[#24342E]"
            />
            <span className="font-mono text-[11px] tabular-nums text-[#64746D] dark:text-[#8E9F98]">
              {timelineSec.toFixed(1)}s / {scene.duration}s
            </span>
          </div>
          <p className="mt-2 text-[11px] text-[#64746D] dark:text-[#8E9F98]">
            Drag any text or ornament on the canvas to move it · Switch tabs to edit Ayat, 3D depth, filters &amp; MS Word animations
          </p>
        </main>
      </div>
    </div>
  );
};
