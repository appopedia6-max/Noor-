import React from 'react';
import {
  Loader2,
  Pause,
  Play,
  Repeat,
  Repeat1,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { RECITERS } from '../data/surahs';
import type { AudioMode } from '../types';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const AudioPlayerBar: React.FC = () => {
  const { settings, updateSettings, navigate } = useApp();
  const {
    track,
    isPlaying,
    isLoading,
    audioError,
    currentTime,
    duration,
    togglePlayPause,
    nextAyah,
    prevAyah,
    seek,
    stop,
  } = useAudio();

  if (!track) return null;

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const cycleRepeat = () => {
    const order: ('off' | 'ayah' | 'surah')[] = ['off', 'ayah', 'surah'];
    const idx = order.indexOf(settings.repeatMode);
    updateSettings({ repeatMode: order[(idx + 1) % order.length] });
  };

  const cycleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    const idx = speeds.indexOf(settings.playbackRate);
    updateSettings({ playbackRate: speeds[(idx + 1) % speeds.length] });
  };

  return (
    <div className="fixed inset-x-0 bottom-[60px] z-30 border-t border-[#D6DFDA] bg-[#FFFFFF]/96 shadow-[0_-8px_24px_rgba(23,33,29,0.08)] backdrop-blur-md md:bottom-0 dark:border-[#2B3A35] dark:bg-[#141C19]/96 dark:shadow-[0_-8px_24px_rgba(0,0,0,0.45)]">
      {/* Seek track hairline */}
      <div className="relative h-1 w-full bg-[#E6ECE8] dark:bg-[#24312C]">
        <div
          className="h-full bg-[#1D6A5F] transition-[width] duration-100 dark:bg-[#55A99B]"
          style={{ width: `${progress}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration || 100}
          step={0.1}
          value={currentTime}
          aria-label="Seek recitation"
          onChange={(e) => seek(Number(e.target.value))}
          className="absolute -top-2 inset-x-0 h-5 w-full cursor-pointer opacity-0"
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Track info */}
        <button
          type="button"
          onClick={() => navigate({ page: 'ayah', surahId: track.surahId, ayahNumber: track.ayahNumber })}
          className="min-w-0 flex-1 text-left cursor-pointer"
        >
          <p className="truncate text-sm font-semibold text-[#17211D] hover:text-[#1D6A5F] dark:text-[#EAF0EC] dark:hover:text-[#55A99B]">
            {track.surahName} <span className="tabular-nums text-[#52625B] dark:text-[#9AA9A2]">{track.surahId}:{track.ayahNumber}</span>
          </p>
          <p className="truncate text-[11px] text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
            {audioError
              ? audioError
              : `${formatTime(currentTime)} / ${formatTime(duration)} · ${
                  (track.playingLang ?? 'arabic') === 'urdu'
                    ? 'Urdu Audio · Shamshad Ali Khan'
                    : `Arabic · ${RECITERS.find((r) => r.id === settings.reciterId)?.name ?? 'Mishary Alafasy'}`
                }`}
          </p>
        </button>

        {/* Playback controls */}
        <div className="flex items-center gap-1 shrink-0 sm:gap-2">
          <button
            type="button"
            onClick={prevAyah}
            aria-label="Previous ayah"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#52625B] transition-colors hover:bg-[#F0F3F0] hover:text-[#17211D] cursor-pointer dark:text-[#9AA9A2] dark:hover:bg-[#1E2A26] dark:hover:text-[#EAF0EC]"
          >
            <SkipBack className="h-4 w-4" strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1D6A5F] text-white transition-colors hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72] dark:hover:bg-[#349284]"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Play className="ml-0.5 h-4 w-4" strokeWidth={2} />
            )}
          </button>

          <button
            type="button"
            onClick={nextAyah}
            aria-label="Next ayah"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#52625B] transition-colors hover:bg-[#F0F3F0] hover:text-[#17211D] cursor-pointer dark:text-[#9AA9A2] dark:hover:bg-[#1E2A26] dark:hover:text-[#EAF0EC]"
          >
            <SkipForward className="h-4 w-4" strokeWidth={1.9} />
          </button>
        </div>

        {/* Extra controls (Desktop) */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={cycleSpeed}
            aria-label="Playback speed"
            className="inline-flex h-9 min-w-[46px] items-center justify-center rounded-md border border-[#E0E6E2] px-2 text-xs font-medium text-[#17211D] tabular-nums hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724]"
          >
            {settings.playbackRate}x
          </button>

          <button
            type="button"
            onClick={cycleRepeat}
            aria-label={`Repeat mode: ${settings.repeatMode}`}
            title={`Repeat: ${settings.repeatMode}`}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${
              settings.repeatMode !== 'off'
                ? 'border-[#1D6A5F]/40 bg-[#1D6A5F]/10 text-[#1D6A5F] dark:border-[#55A99B]/40 dark:bg-[#55A99B]/15 dark:text-[#7AC6B9]'
                : 'border-[#E0E6E2] text-[#52625B] hover:bg-[#F0F3F0] dark:border-[#273430] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]'
            }`}
          >
            {settings.repeatMode === 'ayah' ? (
              <Repeat1 className="h-4 w-4" />
            ) : (
              <Repeat className="h-4 w-4" />
            )}
          </button>

          <select
            value={settings.audioMode}
            aria-label="Audio language mode"
            onChange={(e) => updateSettings({ audioMode: e.target.value as AudioMode })}
            className="h-9 rounded-md border border-[#E0E6E2] bg-[#FFFFFF] px-2 text-xs font-medium text-[#1D6A5F] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#7AC6B9]"
          >
            <option value="arabic">Arabic</option>
            <option value="urdu">Urdu</option>
            <option value="both">AR + UR</option>
          </select>

          <select
            value={settings.reciterId}
            aria-label="Select reciter"
            onChange={(e) => updateSettings({ reciterId: e.target.value })}
            disabled={settings.audioMode === 'urdu'}
            className="h-9 max-w-[155px] rounded-md border border-[#E0E6E2] bg-[#FFFFFF] px-2 text-xs text-[#17211D] cursor-pointer disabled:opacity-50 dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            {RECITERS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={stop}
          aria-label="Close audio player"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#52625B] hover:bg-[#F0F3F0] hover:text-[#17211D] cursor-pointer dark:text-[#9AA9A2] dark:hover:bg-[#1D2724] dark:hover:text-[#EAF0EC]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
