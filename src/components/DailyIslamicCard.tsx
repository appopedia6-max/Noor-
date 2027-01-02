import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEFAULT_STUDIO_CONFIG, type StudioConfig } from '../data/studioData';
import { getTodayDates } from '../lib/islamicDate';
import { renderStudioCanvas } from '../lib/studioRenderer';

interface DailyEntry {
  kind: 'Hadith' | 'Dua' | 'Durood' | 'Quran';
  arabic: string;
  urdu: string;
  english: string;
  reference: string;
  bgId: string;
  stampId: StudioConfig['stampId'];
  material: StudioConfig['textMaterial'];
}

const DAILY_ENTRIES: DailyEntry[] = [
  {
    kind: 'Hadith',
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    urdu: 'تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے',
    english: 'The best among you are those who learn the Quran and teach it.',
    reference: 'Sahih al-Bukhari · 5027',
    bgId: 'celestial-dome',
    stampId: 'muhammad-seal',
    material: 'gold-24k',
  },
  {
    kind: 'Dua',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    urdu: 'اے میرے رب! میرے علم میں اضافہ فرما',
    english: 'My Lord, increase me in knowledge.',
    reference: 'Surah Ta-Ha · 20:114',
    bgId: 'sanctuary-dawn',
    stampId: 'allah-seal',
    material: 'gold-24k',
  },
  {
    kind: 'Durood',
    arabic: 'ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ',
    urdu: 'اے اللہ! درود نازل فرما حضرت محمد ﷺ اور ان کی آل پر',
    english: 'O Allah, send peace and blessings upon Muhammad ﷺ and his family.',
    reference: 'Salawat upon the Prophet ﷺ',
    bgId: 'celestial-dome',
    stampId: 'star-8',
    material: 'pearl-ivory',
  },
  {
    kind: 'Quran',
    arabic: 'فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
    urdu: 'بیشک ہر مشکل کے ساتھ آسانی ہے',
    english: 'Indeed, with hardship comes ease.',
    reference: 'Surah Ash-Sharh · 94:5',
    bgId: 'sanctuary-dawn',
    stampId: 'crescent-star',
    material: 'pearl-ivory',
  },
  {
    kind: 'Hadith',
    arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
    urdu: 'اپنے بھائی کے چہرے پر مسکرانا بھی صدقہ ہے',
    english: 'Your smile in the face of your brother is charity.',
    reference: 'Jami at-Tirmidhi · 1956',
    bgId: 'gold-lanterns',
    stampId: 'rosette',
    material: 'rose-gold',
  },
  {
    kind: 'Dua',
    arabic: 'رَبِّ يَسِّرْ وَلَا تُعَسِّرْ وَتَمِّمْ بِٱلْخَيْرِ',
    urdu: 'اے میرے رب! آسانی فرما، مشکل نہ فرما اور خیر کے ساتھ مکمل فرما',
    english: 'My Lord, make it easy and complete it with goodness.',
    reference: 'Masnoon Dua',
    bgId: 'celestial-dome',
    stampId: 'bismillah-crest',
    material: 'gold-24k',
  },
  {
    kind: 'Durood',
    arabic: 'صَلَّى ٱللَّٰهُ عَلَيْهِ وَسَلَّمَ',
    urdu: 'آپ ﷺ پر اللہ کی رحمتیں اور سلامتی نازل ہو',
    english: 'May the peace and blessings of Allah be upon him.',
    reference: 'Sahih Muslim · 408',
    bgId: 'sanctuary-dawn',
    stampId: 'muhammad-seal',
    material: 'gold-24k',
  },
  {
    kind: 'Quran',
    arabic: 'فَٱذْكُرُونِى أَذْكُرْكُمْ',
    urdu: 'تم مجھے یاد کرو، میں تمہیں یاد کروں گا',
    english: 'So remember Me; I will remember you.',
    reference: 'Surah Al-Baqarah · 2:152',
    bgId: 'midnight-dome',
    stampId: 'rub-el-hizb',
    material: 'pearl-ivory',
  },
  {
    kind: 'Hadith',
    arabic: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
    urdu: 'پاکیزگی نصف ایمان ہے',
    english: 'Cleanliness is half of faith.',
    reference: 'Sahih Muslim · 223',
    bgId: 'celestial-dome',
    stampId: 'wax-seal',
    material: 'gold-24k',
  },
  {
    kind: 'Dua',
    arabic: 'حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ',
    urdu: 'ہمارے لیے اللہ ہی کافی ہے اور وہ بہترین کارساز ہے',
    english: 'Sufficient for us is Allah, and He is the best Disposer of affairs.',
    reference: 'Surah Ali Imran · 3:173',
    bgId: 'sanctuary-dawn',
    stampId: 'allah-seal',
    material: 'gold-24k',
  },
  {
    kind: 'Quran',
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى ٱللَّٰهِ فَهُوَ حَسْبُهُۥ',
    urdu: 'اور جو اللہ پر بھروسہ کرے تو اللہ اسے کافی ہے',
    english: 'And whoever relies upon Allah — then He is sufficient for him.',
    reference: 'Surah At-Talaq · 65:3',
    bgId: 'desert-dusk',
    stampId: 'arch-crest',
    material: 'pearl-ivory',
  },
  {
    kind: 'Hadith',
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
    urdu: 'اعمال کا دارومدار نیتوں پر ہے',
    english: 'Actions are judged by their intentions.',
    reference: 'Sahih al-Bukhari · 1',
    bgId: 'gold-lanterns',
    stampId: 'star-8',
    material: 'gold-24k',
  },
];

export const DailyIslamicCard: React.FC<{
  hijriDate?: string;
  placement?: 'hero' | 'section';
}> = ({ hijriDate, placement = 'section' }) => {
  const { showToast } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [busy, setBusy] = useState(false);

  const today = useMemo(() => getTodayDates(), []);
  const displayHijri = hijriDate || today.hijri;
  const entry = useMemo(
    () => DAILY_ENTRIES[today.dayOfYear % DAILY_ENTRIES.length],
    [today.dayOfYear]
  );

  const config = useMemo<StudioConfig>(
    () => ({
      ...DEFAULT_STUDIO_CONFIG,
      presetId: 'youtube-thumbnail',
      arabicText: entry.arabic,
      urduText: entry.urdu,
      englishText: entry.english,
      referenceText: `${entry.kind} · ${entry.reference} · ${displayHijri}`,
      backgroundId: entry.bgId,
      stampId: entry.stampId,
      stampPosition: 'top-center',
      stampSize: 82,
      textMaterial: entry.material,
      arabicSize: 86,
      urduSize: 38,
      englishSize: 28,
      depth3D: 11,
      angle3D: 130,
      frameStyle: 'double',
      frameInset: 30,
      frameOpacity: 74,
      glassPanel: 'dark-smoked',
      glassOpacity: 28,
      scrimOpacity: 24,
      bgSaturation: 116,
      bgBrightness: 96,
      showWatermark: true,
    }),
    [entry, displayHijri]
  );

  useEffect(() => {
    let cancelled = false;
    const draw = async () => {
      try {
        if (document.fonts?.ready) await document.fonts.ready;
        if (!cancelled && canvasRef.current) {
          await renderStudioCanvas(canvasRef.current, config, 1);
        }
      } catch {
        // ignore
      }
    };
    void draw();
    return () => {
      cancelled = true;
    };
  }, [config]);

  const makeBlob = async (): Promise<Blob | null> => {
    if (!canvasRef.current) return null;
    await renderStudioCanvas(canvasRef.current, config, 1);
    return new Promise((resolve) =>
      canvasRef.current?.toBlob((b) => resolve(b), 'image/png', 0.95)
    );
  };

  const handleDownload = async () => {
    setBusy(true);
    try {
      const blob = await makeBlob();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `noor-daily-${entry.kind.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 800);
      showToast("Today's 3D Islamic picture downloaded");
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    setBusy(true);
    try {
      const blob = await makeBlob();
      if (!blob) return;
      const shareText = `${entry.arabic}\n\n${entry.urdu}\n${entry.english}\n— ${entry.reference} (${displayHijri})\n\nhttps://noor-phi-virid.vercel.app`;
      const file = new File([blob], `noor-daily-${entry.kind.toLowerCase()}.png`, { type: 'image/png' });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Daily ${entry.kind} — Noor`,
          text: shareText,
        });
      } else {
        await navigator.clipboard?.writeText(shareText).catch(() => {});
        await handleDownload();
        showToast('Picture downloaded & text copied to share');
      }
    } catch {
      // cancelled
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={placement === 'hero' ? 'text-left' : 'mx-auto mt-10 max-w-4xl'}>
      <div className="mb-2.5 flex items-center justify-between gap-2 px-0.5">
        <h2 className="font-display text-xl font-semibold text-[#14201B] sm:text-2xl dark:text-[#F0F5F2]">
          Daily 3D Reflection
        </h2>
        <span className="text-[11px] font-medium text-[#5E6F68] dark:text-[#93A59E]">
          {entry.kind} · {displayHijri}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#D4B36A]/35 bg-[#091310] shadow-[0_14px_38px_-16px_rgba(12,42,35,0.45)] dark:border-[#D4B36A]/25 dark:shadow-[0_16px_42px_-18px_rgba(0,0,0,0.75)]">
        <canvas
          ref={canvasRef}
          className="block h-auto w-full"
          aria-label={`Daily 3D ${entry.kind}: ${entry.english}`}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 px-0.5">
        <p className="min-w-0 break-words text-xs font-medium leading-snug text-[#52625B] dark:text-[#9AA9A2]">
          <span className="text-[#1D6A5F] dark:text-[#55A99B]">Today&apos;s {entry.kind}</span> · {entry.reference}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={handleDownload}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>Save HD</span>
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleShare}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <Share2 className="h-3.5 w-3.5 shrink-0" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};
