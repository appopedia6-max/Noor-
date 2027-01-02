import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { getAudioUrl, getGlobalAyahNumber, getSurahMeta, getUrduAudioUrl } from '../data/surahs';
import type { AudioTrack } from '../types';
import { useApp } from './AppContext';

interface AudioContextValue {
  track: AudioTrack | null;
  isPlaying: boolean;
  isLoading: boolean;
  audioError: string | null;
  currentTime: number;
  duration: number;
  playAyah: (
    surahId: number,
    ayahNumber: number,
    continuous?: boolean,
    forceLang?: 'arabic' | 'urdu'
  ) => void;
  togglePlayPause: () => void;
  nextAyah: () => void;
  prevAyah: () => void;
  seek: (time: number) => void;
  stop: () => void;
  speakArabicText: (text: string, label: string, options?: { rate?: number }) => void;
  stopSpeech: () => void;
  isSpeakingLabel: string | null;
}

const AudioContext = createContext<AudioContextValue | null>(null);

function resolveAudioSrc(reciterId: string, globalAyah: number, lang: 'arabic' | 'urdu'): string {
  return lang === 'urdu' ? getUrduAudioUrl(globalAyah) : getAudioUrl(reciterId, globalAyah);
}

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings } = useApp();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [track, setTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isSpeakingLabel, setIsSpeakingLabel] = useState<string | null>(null);

  const trackRef = useRef<AudioTrack | null>(null);
  trackRef.current = track;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingLabel(null);
  }, []);

  const loadAndPlay = useCallback(
    (nextTrack: AudioTrack, reciterId: string, rate: number) => {
      stopSpeech();
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = 'auto';
      }
      const audio = audioRef.current;
      const playLang: 'arabic' | 'urdu' =
        nextTrack.playingLang ??
        (settingsRef.current.audioMode === 'urdu' ? 'urdu' : 'arabic');
      const finalTrack: AudioTrack = { ...nextTrack, playingLang: playLang };

      setTrack(finalTrack);
      setAudioError(null);
      setIsLoading(true);
      setCurrentTime(0);
      setDuration(0);

      const url = resolveAudioSrc(reciterId, finalTrack.globalAyah, playLang);
      if (audio.src !== url) {
        audio.src = url;
      }
      audio.playbackRate = rate;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsLoading(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsLoading(false);
          setAudioError(
            navigator.onLine
              ? playLang === 'urdu'
                ? 'Unable to load Urdu audio right now.'
                : 'Unable to load recitation audio right now.'
              : 'Offline — connect once to cache this audio.'
          );
        });
    },
    [stopSpeech]
  );

  const playAyah = useCallback(
    (surahId: number, ayahNumber: number, continuous = true, forceLang?: 'arabic' | 'urdu') => {
      const meta = getSurahMeta(surahId);
      if (!meta) return;
      const clamped = Math.max(1, Math.min(ayahNumber, meta.numberOfAyahs));
      const current = trackRef.current;
      const targetLang: 'arabic' | 'urdu' =
        forceLang ?? (settingsRef.current.audioMode === 'urdu' ? 'urdu' : 'arabic');
      const globalAyah = getGlobalAyahNumber(surahId, clamped);
      const targetUrl = resolveAudioSrc(settingsRef.current.reciterId, globalAyah, targetLang);

      // Toggle pause if tapping the exact currently playing ayah & audio language
      if (
        !forceLang &&
        current &&
        current.surahId === surahId &&
        current.ayahNumber === clamped &&
        audioRef.current &&
        audioRef.current.src === targetUrl
      ) {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
        }
        return;
      }

      loadAndPlay(
        {
          surahId,
          surahName: meta.englishName,
          ayahNumber: clamped,
          globalAyah,
          totalAyahs: meta.numberOfAyahs,
          continuous,
          playingLang: targetLang,
        },
        settingsRef.current.reciterId,
        settingsRef.current.playbackRate
      );
    },
    [isPlaying, loadAndPlay]
  );

  const nextAyah = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const startLang: 'arabic' | 'urdu' =
      settingsRef.current.audioMode === 'urdu' ? 'urdu' : 'arabic';
    if (t.ayahNumber < t.totalAyahs) {
      loadAndPlay(
        {
          ...t,
          ayahNumber: t.ayahNumber + 1,
          globalAyah: getGlobalAyahNumber(t.surahId, t.ayahNumber + 1),
          playingLang: startLang,
        },
        settingsRef.current.reciterId,
        settingsRef.current.playbackRate
      );
    } else if (t.surahId < 114) {
      const nextMeta = getSurahMeta(t.surahId + 1);
      if (nextMeta) {
        loadAndPlay(
          {
            surahId: nextMeta.number,
            surahName: nextMeta.englishName,
            ayahNumber: 1,
            globalAyah: nextMeta.firstGlobalAyah,
            totalAyahs: nextMeta.numberOfAyahs,
            continuous: t.continuous,
            playingLang: startLang,
          },
          settingsRef.current.reciterId,
          settingsRef.current.playbackRate
        );
      }
    }
  }, [loadAndPlay]);

  const prevAyah = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const startLang: 'arabic' | 'urdu' =
      settingsRef.current.audioMode === 'urdu' ? 'urdu' : 'arabic';
    if (t.ayahNumber > 1) {
      loadAndPlay(
        {
          ...t,
          ayahNumber: t.ayahNumber - 1,
          globalAyah: getGlobalAyahNumber(t.surahId, t.ayahNumber - 1),
          playingLang: startLang,
        },
        settingsRef.current.reciterId,
        settingsRef.current.playbackRate
      );
    } else if (t.surahId > 1) {
      const prevMeta = getSurahMeta(t.surahId - 1);
      if (prevMeta) {
        loadAndPlay(
          {
            surahId: prevMeta.number,
            surahName: prevMeta.englishName,
            ayahNumber: prevMeta.numberOfAyahs,
            globalAyah: getGlobalAyahNumber(prevMeta.number, prevMeta.numberOfAyahs),
            totalAyahs: prevMeta.numberOfAyahs,
            continuous: t.continuous,
            playingLang: startLang,
          },
          settingsRef.current.reciterId,
          settingsRef.current.playbackRate
        );
      }
    }
  }, [loadAndPlay]);

  // Wire audio element events
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'auto';
    }
    const audio = audioRef.current;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () =>
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnded = () => {
      const t = trackRef.current;
      const s = settingsRef.current;
      if (!t) {
        setIsPlaying(false);
        return;
      }

      // If in "both" mode and Arabic just finished, immediately play Urdu translation audio!
      if (s.audioMode === 'both' && (t.playingLang ?? 'arabic') === 'arabic') {
        loadAndPlay({ ...t, playingLang: 'urdu' }, s.reciterId, s.playbackRate);
        return;
      }

      if (s.repeatMode === 'ayah') {
        const startLang: 'arabic' | 'urdu' = s.audioMode === 'urdu' ? 'urdu' : 'arabic';
        loadAndPlay({ ...t, playingLang: startLang }, s.reciterId, s.playbackRate);
        return;
      }

      if (t.continuous) {
        if (t.ayahNumber < t.totalAyahs) {
          nextAyah();
          return;
        }
        if (s.repeatMode === 'surah') {
          const startLang: 'arabic' | 'urdu' = s.audioMode === 'urdu' ? 'urdu' : 'arabic';
          loadAndPlay(
            {
              ...t,
              ayahNumber: 1,
              globalAyah: getGlobalAyahNumber(t.surahId, 1),
              playingLang: startLang,
            },
            s.reciterId,
            s.playbackRate
          );
          return;
        }
      }
      setIsPlaying(false);
    };
    const onError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setAudioError(
        navigator.onLine
          ? 'Audio stream could not load for this verse.'
          : 'Offline — audio requires an internet connection unless previously played.'
      );
    };
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => setIsLoading(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('durationchange', onDurationChange);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('durationchange', onDurationChange);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
    };
  }, [loadAndPlay, nextAyah]);

  // Apply playback rate changes dynamically
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = settings.playbackRate;
  }, [settings.playbackRate]);

  // Switch audio stream dynamically when reciter or audioMode changes during playback
  const prevReciterRef = useRef(settings.reciterId);
  const prevAudioModeRef = useRef(settings.audioMode);
  useEffect(() => {
    const reciterChanged = prevReciterRef.current !== settings.reciterId;
    const modeChanged = prevAudioModeRef.current !== settings.audioMode;
    prevReciterRef.current = settings.reciterId;
    prevAudioModeRef.current = settings.audioMode;

    if ((reciterChanged || modeChanged) && trackRef.current && isPlaying) {
      const nextLang: 'arabic' | 'urdu' =
        settings.audioMode === 'urdu' ? 'urdu' : modeChanged ? 'arabic' : trackRef.current.playingLang ?? 'arabic';
      loadAndPlay({ ...trackRef.current, playingLang: nextLang }, settings.reciterId, settings.playbackRate);
    }
  }, [settings.reciterId, settings.audioMode, settings.playbackRate, isPlaying, loadAndPlay]);

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !trackRef.current) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(null);
        })
        .catch(() => {
          setAudioError('Could not resume playback.');
        });
    }
  }, [isPlaying]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(time)) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setTrack(null);
    setAudioError(null);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  const speakArabicText = useCallback(
    (text: string, label: string, options?: { rate?: number }) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      if (isSpeakingLabel === label) {
        stopSpeech();
        return;
      }
      if (audioRef.current && isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      const synth = window.speechSynthesis;
      synth.cancel();

      const voices = synth.getVoices ? synth.getVoices() : [];
      const arabicVoice =
        voices.find((v) => v.lang.toLowerCase() === 'ar-sa') ||
        voices.find((v) => v.lang.toLowerCase() === 'ar-eg') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('ar'));

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = arabicVoice?.lang || 'ar-SA';
      if (arabicVoice) utter.voice = arabicVoice;
      utter.rate = options?.rate ?? 0.8;
      utter.pitch = 1;
      utter.onend = () => setIsSpeakingLabel(null);
      utter.onerror = () => setIsSpeakingLabel(null);
      setIsSpeakingLabel(label);
      synth.speak(utter);
    },
    [isPlaying, isSpeakingLabel, stopSpeech]
  );

  return (
    <AudioContext.Provider
      value={{
        track,
        isPlaying,
        isLoading,
        audioError,
        currentTime,
        duration,
        playAyah,
        togglePlayPause,
        nextAyah,
        prevAyah,
        seek,
        stop,
        speakArabicText,
        stopSpeech,
        isSpeakingLabel,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}
