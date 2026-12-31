import React from 'react';
import { Minus, Moon, Plus, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RECITERS } from '../data/surahs';

export const ReaderToolbar: React.FC = () => {
  const { settings, updateSettings, theme, toggleTheme } = useApp();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E0E6E2] py-3 dark:border-[#273430]">
      {/* Language toggles */}
      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EEF2EF] p-1 dark:bg-[#18211E]">
        {[
          { key: 'showTranslationEn' as const, label: 'English' },
          { key: 'showTranslationUr' as const, label: 'Urdu' },
          { key: 'showTransliteration' as const, label: 'Transliteration' },
        ].map((opt) => {
          const active = settings[opt.key];
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => updateSettings({ [opt.key]: !active })}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-xs dark:bg-[#22302B] dark:text-[#7AC6B9]'
                  : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Font size, Reciter, Theme */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex items-center rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] dark:border-[#273430] dark:bg-[#161E1B]">
          <button
            type="button"
            onClick={() => updateSettings({ arabicFontSize: Math.max(22, settings.arabicFontSize - 2) })}
            aria-label="Decrease Arabic font size"
            className="inline-flex h-8 w-8 items-center justify-center text-[#52625B] hover:text-[#17211D] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="px-2 text-xs font-medium text-[#17211D] tabular-nums dark:text-[#EAF0EC]">
            {settings.arabicFontSize}px
          </span>
          <button
            type="button"
            onClick={() => updateSettings({ arabicFontSize: Math.min(48, settings.arabicFontSize + 2) })}
            aria-label="Increase Arabic font size"
            className="inline-flex h-8 w-8 items-center justify-center text-[#52625B] hover:text-[#17211D] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        <select
          value={settings.audioMode}
          aria-label="Audio language"
          onChange={(e) => updateSettings({ audioMode: e.target.value as 'arabic' | 'urdu' | 'both' })}
          className="h-8 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-2 text-xs font-medium text-[#1D6A5F] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#7AC6B9]"
        >
          <option value="arabic">Audio: Arabic</option>
          <option value="urdu">Audio: Urdu</option>
          <option value="both">Audio: AR + UR</option>
        </select>

        <select
          value={settings.reciterId}
          aria-label="Select reciter"
          onChange={(e) => updateSettings({ reciterId: e.target.value })}
          className="h-8 max-w-[150px] rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-2 text-xs text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
        >
          {RECITERS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] text-[#52625B] hover:text-[#17211D] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]"
        >
          {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
};
