import React, { useEffect, useState } from 'react';

export const SplashAnimation: React.FC = () => {
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return 'done';
      }
      if (sessionStorage.getItem('noor-splash-shown') === '1') {
        return 'done';
      }
    } catch {
      // ignore
    }
    return 'enter';
  });

  useEffect(() => {
    if (phase === 'done') return;
    try {
      sessionStorage.setItem('noor-splash-shown', '1');
    } catch {
      // ignore
    }

    const t1 = window.setTimeout(() => setPhase('exit'), 1150);
    const t2 = window.setTimeout(() => setPhase('done'), 1650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0F1513] text-[#EAF0EC] transition-opacity duration-500 ${
        phase === 'exit' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center px-6 text-center">
        <svg
          width="58"
          height="58"
          viewBox="0 0 64 64"
          className="mb-4 text-[#DEC07C] transition-transform duration-700"
          style={{ transform: phase === 'enter' ? 'scale(1)' : 'scale(1.08)' }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <rect x="16" y="16" width="32" height="32" />
          <rect x="16" y="16" width="32" height="32" transform="rotate(45 32 32)" />
          <circle cx="32" cy="32" r="5" fill="currentColor" fillOpacity="0.85" />
        </svg>

        <p className="font-arabic text-4xl text-[#DEC07C] sm:text-5xl">
          بِسْمِ ٱللَّٰهِ
        </p>

        <p className="mt-2 font-wordmark text-6xl font-semibold text-white sm:text-7xl">
          Noor
        </p>

        <div className="mt-4 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#DEC07C] to-transparent" />

        <p dir="rtl" className="mt-3 font-urdu text-base text-[#9FC9BE]">
          روشنی، علم اور سکون کا ڈیجیٹل مرکز
        </p>
      </div>
    </div>
  );
};
