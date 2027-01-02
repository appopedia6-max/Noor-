import React, { useEffect, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_LANGUAGES } from '../lib/i18n';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ compact }) => {
  const { lang, meta, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Choose language"
        className={`inline-flex items-center gap-1.5 rounded-xl border border-[#DCE3DE] bg-white text-xs font-semibold text-[#17211D] transition-colors hover:bg-[#F3F6F4] cursor-pointer dark:border-[#24322D] dark:bg-[#131B18] dark:text-[#EAF0EC] dark:hover:bg-[#1A2420] ${
          compact ? 'h-10 px-2.5' : 'h-10 px-3'
        }`}
      >
        <Globe className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#5EEAD4]" strokeWidth={2} />
        <span>{meta.shortLabel}</span>
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-[#DCE3DE] bg-white p-1.5 shadow-xl dark:border-[#24322D] dark:bg-[#141C19]">
          <div className="max-h-72 overflow-y-auto">
            {UI_LANGUAGES.map((item) => {
              const active = item.code === lang;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLang(item.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EAF5F2] font-semibold text-[#0F766E] dark:bg-[#162923] dark:text-[#5EEAD4]'
                      : 'text-[#17211D] hover:bg-[#F3F6F4] dark:text-[#EAF0EC] dark:hover:bg-[#1C2723]'
                  }`}
                >
                  <div>
                    <p className="font-semibold">{item.nativeName}</p>
                    <p className="text-[10px] text-[#64746D] dark:text-[#8FA099]">{item.region}</p>
                  </div>
                  {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
