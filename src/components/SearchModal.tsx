import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, CalendarHeart, CheckSquare, Clock, Compass, FileText, Heart, Layers, Search, ShieldCheck, Sparkles, Users, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ARTICLES_DATA } from '../data/articlesData';
import { BUNDLED_SURAHS, FEATURED_AYAHS } from '../data/bundledQuran';
import { DUAS_DATA } from '../data/duasData';
import { DUROOD_DATA } from '../data/duroodData';
import { EIDS_DATA } from '../data/eidsData';
import { HADITH_DATA } from '../data/hadithData';
import { HISTORY_DATA } from '../data/historyData';
import { HISTORY_KEYS } from '../data/historyKeys';
import { KALMAS_DATA } from '../data/kalmasData';
import { ALL_MUSLIM_NAMES } from '../data/muslimNamesData';
import { PRAYERS_DATA } from '../data/namazData';
import { NAMAZ_RECITATIONS } from '../data/namazRecitationsData';
import { PROPHETS_DATA } from '../data/prophetsData';
import { getSurahMeta, SURAHS } from '../data/surahs';
import { HADITH_BOOKS } from '../lib/hadithService';
import type { Route } from '../types';

type FilterTab = 'all' | 'quran' | 'hadith' | 'articles' | 'history' | 'duas' | 'durood' | 'kalma' | 'namaz' | 'names' | 'eids' | 'tracker' | 'ai';

interface SearchResult {
  key: string;
  category: Exclude<FilterTab, 'all'>;
  title: string;
  subtitle: string;
  arabic?: string;
  route: Route;
}

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setSearchOpen, navigate } = useApp();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<FilterTab>('all');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
      setTab('all');
    }
  }, [isSearchOpen]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const list: SearchResult[] = [];

    // Direct Surah:Ayah jump (e.g., "2:255" or "36 1")
    const refMatch = q.match(/^(\d{1,3})\s*[:\s]\s*(\d{1,3})$/);
    if (refMatch) {
      const sId = Number(refMatch[1]);
      const aNum = Number(refMatch[2]);
      const meta = getSurahMeta(sId);
      if (meta && aNum >= 1 && aNum <= meta.numberOfAyahs) {
        list.push({
          key: `jump-${sId}-${aNum}`,
          category: 'quran',
          title: `Go to ${meta.englishName} (${sId}:${aNum})`,
          subtitle: `${meta.englishNameTranslation} · Verse ${aNum} of ${meta.numberOfAyahs}`,
          arabic: meta.name,
          route: { page: 'ayah', surahId: sId, ayahNumber: aNum },
        });
      }
    }

    if (!q) {
      // Curated quick suggestions
      list.push(
        {
          key: 'q-kursi',
          category: 'quran',
          title: 'Ayat al-Kursi (2:255)',
          subtitle: 'Al-Baqarah · Verse 255',
          arabic: 'آية الكرسي',
          route: { page: 'ayah', surahId: 2, ayahNumber: 255 },
        },
        {
          key: 'q-nur',
          category: 'quran',
          title: 'Verse of Light (24:35)',
          subtitle: 'An-Nur · Verse 35',
          arabic: 'آية النور',
          route: { page: 'ayah', surahId: 24, ayahNumber: 35 },
        },
        {
          key: 'q-yasin',
          category: 'quran',
          title: 'Surah Ya-Sin (36)',
          subtitle: '83 Verses · Meccan',
          arabic: 'يس',
          route: { page: 'surah', surahId: 36 },
        },
        {
          key: 'h-intentions',
          category: 'hadith',
          title: 'Actions Are Judged by Intentions',
          subtitle: 'Sahih al-Bukhari 1 · Urdu & English',
          route: { page: 'hadith-detail', id: 'bukhari-1' },
        },
        {
          key: 'prophet-adam',
          category: 'history',
          title: 'Hazrat Adam (AS) to Hazrat Muhammad (ﷺ)',
          subtitle: 'All 25 Prophets · Dedicated History Pages',
          arabic: 'آدم عليه السلام',
          route: { page: 'prophet-detail', slug: 'adam' },
        },
        {
          key: 'his-hira',
          category: 'history',
          title: 'The First Revelation at Cave Hira',
          subtitle: 'Prophetic Era · 610 CE',
          route: { page: 'history-detail', slug: 'first-revelation-cave-hira' },
        },
        {
          key: 'd-ibrahim',
          category: 'durood',
          title: 'Durood Ibrahim',
          subtitle: 'As-Salat al-Ibrahimiyyah · Sahih al-Bukhari 3370',
          route: { page: 'durood-detail', id: 'durood-ibrahim' },
        },
        {
          key: 'k-1',
          category: 'kalma',
          title: '6 Kalmas (Dedicated Pages)',
          subtitle: 'Tayyabah to Radd-e-Kufr · Arabic audio, Urdu & English',
          route: { page: 'kalmas' },
        },
        {
          key: 'n-method',
          category: 'namaz',
          title: 'Namaz Method & All Prayers',
          subtitle: 'Step-by-step guide · Farz, Wajib, Sunnah & Nafl',
          route: { page: 'namaz' },
        },
        {
          key: 't-ibadat',
          category: 'tracker',
          title: 'Daily Ibadat Tracker',
          subtitle: '5 Namaz, Quran pages, Azkar & streak tracker',
          route: { page: 'tracker' },
        },
        {
          key: 'ai-ask',
          category: 'ai',
          title: 'Ask Noor AI',
          subtitle: 'Chat for Islamic & scientific answers',
          route: { page: 'youtube-ai' },
        }
      );
      return tab === 'all' ? list : list.filter((r) => r.category === tab);
    }

    // Surahs
    if (tab === 'all' || tab === 'quran') {
      for (const s of SURAHS) {
        if (
          s.englishName.toLowerCase().includes(q) ||
          s.englishNameTranslation.toLowerCase().includes(q) ||
          s.name.includes(q) ||
          s.urduName.includes(q) ||
          String(s.number) === q
        ) {
          list.push({
            key: `surah-${s.number}`,
            category: 'quran',
            title: `${s.number}. Surah ${s.englishName}`,
            subtitle: `${s.englishNameTranslation} · ${s.revelationType} · ${s.numberOfAyahs} verses`,
            arabic: s.name,
            route: { page: 'surah', surahId: s.number },
          });
        }
      }

      // Featured ayahs
      for (const a of FEATURED_AYAHS) {
        if (
          a.label.toLowerCase().includes(q) ||
          a.english.toLowerCase().includes(q) ||
          a.urdu.includes(q) ||
          a.transliteration.toLowerCase().includes(q)
        ) {
          list.push({
            key: `feat-${a.surahId}-${a.numberInSurah}`,
            category: 'quran',
            title: `${a.surahName} ${a.surahId}:${a.numberInSurah} — ${a.label}`,
            subtitle: a.english.slice(0, 95),
            arabic: a.arabic.slice(0, 48),
            route: { page: 'ayah', surahId: a.surahId, ayahNumber: a.numberInSurah },
          });
        }
      }

      // Bundled ayahs text
      for (const surah of Object.values(BUNDLED_SURAHS)) {
        for (const a of surah.ayahs) {
          if (
            a.english.toLowerCase().includes(q) ||
            a.urdu.includes(q) ||
            a.transliteration.toLowerCase().includes(q) ||
            a.arabic.includes(q)
          ) {
            list.push({
              key: `ba-${surah.meta.number}-${a.numberInSurah}`,
              category: 'quran',
              title: `${surah.meta.englishName} ${surah.meta.number}:${a.numberInSurah}`,
              subtitle: a.english.slice(0, 100),
              arabic: a.arabic,
              route: { page: 'ayah', surahId: surah.meta.number, ayahNumber: a.numberInSurah },
            });
          }
        }
      }
    }

    // Direct Hadith jump (e.g., "bukhari 1", "muslim 2564", "tirmidhi:1956", "abudawud 4941")
    const hadithJump = q.match(/^(bukhari|muslim|tirmidhi|abudawud|abu\s*dawud|nasai|ibnmajah|ibn\s*majah|malik|nawawi|qudsi)\s*[:#]?\s*(\d{1,5})$/);
    if (hadithJump) {
      const slugRaw = hadithJump[1].replace(/\s+/g, '');
      const num = Number(hadithJump[2]);
      const book = HADITH_BOOKS.find((b) => b.slug === slugRaw);
      if (book && num >= 1 && num <= book.totalHadiths) {
        list.push({
          key: `hjump-${book.slug}-${num}`,
          category: 'hadith',
          title: `Go to ${book.name} #${num}`,
          subtitle: `Dedicated Hadith page · ${book.hasUrdu ? 'Arabic, Urdu & English' : 'Arabic & English'}`,
          arabic: book.arabicName,
          route: { page: 'hadith-number', collection: book.slug, number: num },
        });
      }
    }

    // Hadith
    if (tab === 'all' || tab === 'hadith') {
      for (const b of HADITH_BOOKS) {
        if (
          b.name.toLowerCase().includes(q) ||
          b.shortName.toLowerCase().includes(q) ||
          b.slug.includes(q) ||
          b.arabicName.includes(q) ||
          b.urduName.includes(q)
        ) {
          list.push({
            key: `hadith-book-${b.slug}`,
            category: 'hadith',
            title: `${b.name} (${b.totalHadiths.toLocaleString()} Hadiths)`,
            subtitle: `${b.compiler} · ${b.totalSections} ${b.totalSections === 1 ? 'Book' : 'Books'}`,
            arabic: b.arabicName,
            route: { page: 'hadith-collection', collection: b.slug },
          });
        }
      }

      for (const h of HADITH_DATA) {
        if (
          h.titleEn.toLowerCase().includes(q) ||
          h.titleUr.includes(q) ||
          h.english.toLowerCase().includes(q) ||
          h.urdu.includes(q) ||
          h.collection.toLowerCase().includes(q) ||
          h.narratorEn.toLowerCase().includes(q) ||
          h.topic.toLowerCase().includes(q) ||
          h.number.includes(q)
        ) {
          list.push({
            key: `hadith-${h.id}`,
            category: 'hadith',
            title: h.titleEn,
            subtitle: `${h.collection} ${h.number} · ${h.narratorEn}`,
            route: { page: 'hadith-detail', id: h.id },
          });
        }
      }
    }

    // History, Prophets & Search-Key Topics
    if (tab === 'all' || tab === 'history') {
      for (const p of PROPHETS_DATA) {
        if (
          p.nameEn.toLowerCase().includes(q) ||
          p.nameUr.includes(q) ||
          p.arabicName.includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.era.toLowerCase().includes(q) ||
          p.summaryEn.toLowerCase().includes(q) ||
          p.summaryUr.includes(q)
        ) {
          list.push({
            key: `prophet-${p.slug}`,
            category: 'history',
            title: `${p.order}. ${p.nameEn}`,
            subtitle: `${p.title} · ${p.era}`,
            arabic: p.arabicName,
            route: { page: 'prophet-detail', slug: p.slug },
          });
        }
      }

      for (const hk of HISTORY_KEYS) {
        if (
          hk.label.toLowerCase().includes(q) ||
          hk.urduLabel.includes(q) ||
          hk.summaryEn.toLowerCase().includes(q) ||
          hk.keywords.some((kw) => kw.toLowerCase().includes(q))
        ) {
          list.push({
            key: `hkey-${hk.slug}`,
            category: 'history',
            title: `Main Point: ${hk.label}`,
            subtitle: `${hk.urduLabel} · Key-Point Topic Page`,
            route: { page: 'history-key', keySlug: hk.slug },
          });
        }
      }

      for (const t of HISTORY_DATA) {
        if (
          t.title.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q) ||
          t.era.toLowerCase().includes(q) ||
          t.location.toLowerCase().includes(q) ||
          t.arabicTitle.includes(q) ||
          t.summary.toLowerCase().includes(q)
        ) {
          list.push({
            key: `hist-${t.slug}`,
            category: 'history',
            title: t.title,
            subtitle: `${t.era} · ${t.period} · ${t.readTime}`,
            route: { page: 'history-detail', slug: t.slug },
          });
        }
      }
    }

    // Duas
    if (tab === 'all' || tab === 'duas') {
      for (const d of DUAS_DATA) {
        if (
          d.titleEn.toLowerCase().includes(q) ||
          d.titleUr.includes(q) ||
          d.english.toLowerCase().includes(q) ||
          d.urdu.includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.transliteration.toLowerCase().includes(q)
        ) {
          list.push({
            key: `dua-${d.id}`,
            category: 'duas',
            title: d.titleEn,
            subtitle: `${d.category} · ${d.source}`,
            route: { page: 'dua-detail', id: d.id },
          });
        }
      }
    }

    // Durood
    if (tab === 'all' || tab === 'durood') {
      for (const dr of DUROOD_DATA) {
        if (
          dr.titleEn.toLowerCase().includes(q) ||
          dr.titleUr.includes(q) ||
          dr.english.toLowerCase().includes(q) ||
          dr.urdu.includes(q) ||
          dr.transliteration.toLowerCase().includes(q)
        ) {
          list.push({
            key: `durood-${dr.id}`,
            category: 'durood',
            title: dr.titleEn,
            subtitle: dr.source,
            route: { page: 'durood-detail', id: dr.id },
          });
        }
      }
    }

    // 6 Kalmas
    if (tab === 'all' || tab === 'kalma') {
      for (const k of KALMAS_DATA) {
        if (
          k.titleEn.toLowerCase().includes(q) ||
          k.titleUr.includes(q) ||
          k.subtitleEn.toLowerCase().includes(q) ||
          k.slug.includes(q) ||
          'kalma'.includes(q) ||
          'kalima'.includes(q) ||
          q.includes('kalma')
        ) {
          list.push({
            key: `kalma-${k.id}`,
            category: 'kalma',
            title: k.titleEn,
            subtitle: `${k.titleUr} · ${k.subtitleEn}`,
            route: { page: 'kalma-detail', id: k.id },
          });
        }
      }
    }

    // Namaz & All Prayers
    if (tab === 'all' || tab === 'namaz') {
      if ('namaz salah prayer method tareeqa tariqa'.includes(q) || q.includes('namaz')) {
        list.push({
          key: 'namaz-method',
          category: 'namaz',
          title: 'Step-by-Step Namaz Method',
          subtitle: 'نماز کا مکمل طریقہ · 9 steps with Arabic audio',
          route: { page: 'namaz-method' },
        });
      }
      for (const p of PRAYERS_DATA) {
        if (
          p.nameEn.toLowerCase().includes(q) ||
          p.nameUr.includes(q) ||
          p.obligation.toLowerCase().includes(q) ||
          p.purposeEn.toLowerCase().includes(q) ||
          p.slug.includes(q) ||
          q.includes('namaz') ||
          q.includes('prayer')
        ) {
          list.push({
            key: `namaz-${p.slug}`,
            category: 'namaz',
            title: `${p.nameEn} (${p.obligation})`,
            subtitle: `${p.totalSummary} · ${p.nameUr}`,
            arabic: p.arabicName,
            route: { page: 'namaz-detail', slug: p.slug },
          });
        }
      }
    }

    // Namaz Recitations
    if (tab === 'all' || tab === 'namaz') {
      for (const r of NAMAZ_RECITATIONS) {
        if (
          r.titleEn.toLowerCase().includes(q) ||
          r.titleUr.includes(q) ||
          r.transliteration.toLowerCase().includes(q) ||
          r.group.toLowerCase().includes(q)
        ) {
          list.push({
            key: `rec-${r.id}`,
            category: 'namaz',
            title: `${r.titleEn} (Recited in Namaz)`,
            subtitle: `${r.titleUr} · ${r.whenEn.slice(0, 60)}`,
            route: { page: 'namaz-recitations' },
          });
        }
      }
    }

    // 500+ Muslim Names (cap at 12 matches so search stays snappy)
    if (tab === 'all' || tab === 'names') {
      let nameHits = 0;
      for (const n of ALL_MUSLIM_NAMES) {
        if (nameHits >= 12) break;
        if (
          n.nameEn.toLowerCase().includes(q) ||
          n.nameUr.includes(q) ||
          n.arabic.includes(q) ||
          n.meaningEn.toLowerCase().includes(q) ||
          n.meaningUr.includes(q)
        ) {
          list.push({
            key: `name-${n.slug}`,
            category: 'names',
            title: `${n.nameEn} (${n.gender === 'boy' ? 'Boy' : 'Girl'})`,
            subtitle: `${n.nameUr} · ${n.meaningEn}`,
            arabic: n.arabic,
            route: { page: 'name-detail', slug: n.slug },
          });
          nameHits++;
        }
      }
    }

    // Eids & Blessed Days
    if (tab === 'all' || tab === 'eids') {
      for (const e of EIDS_DATA) {
        if (
          e.nameEn.toLowerCase().includes(q) ||
          e.nameUr.includes(q) ||
          e.meaningEn.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          q.includes('eid')
        ) {
          list.push({
            key: `eid-${e.slug}`,
            category: 'eids',
            title: e.nameEn,
            subtitle: `${e.nameUr} · ${e.dateLabel}`,
            arabic: e.arabicName,
            route: { page: 'eid-detail', slug: e.slug },
          });
        }
      }
    }

    // Articles (English & Urdu)
    if (tab === 'all' || tab === 'articles') {
      for (const art of ARTICLES_DATA) {
        if (
          art.en.title.toLowerCase().includes(q) ||
          art.en.excerpt.toLowerCase().includes(q) ||
          art.ur.title.includes(q) ||
          art.category.toLowerCase().includes(q) ||
          art.categoryUr.includes(q)
        ) {
          list.push({
            key: `art-${art.slug}`,
            category: 'articles',
            title: art.en.title,
            subtitle: `${art.category} · ${art.en.readTime} · ${art.ur.title}`,
            route: { page: 'article-detail', slug: art.slug, lang: 'en' },
          });
        }
      }
    }

    return list.slice(0, 28);
  }, [query, tab]);

  if (!isSearchOpen) return null;

  const iconFor = (cat: SearchResult['category']) => {
    switch (cat) {
      case 'quran':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"><BookOpen className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'hadith':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"><Compass className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'history':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"><Clock className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'duas':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"><Heart className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'durood':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"><Sparkles className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'kalma':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"><ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'namaz':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"><Layers className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'names':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300"><Users className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'articles':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-100 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300"><FileText className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'eids':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-yellow-100 text-yellow-700 dark:bg-yellow-950/60 dark:text-yellow-300"><CalendarHeart className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'tracker':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"><CheckSquare className="h-3.5 w-3.5" strokeWidth={2} /></span>;
      case 'ai':
        return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-teal-600 to-amber-600 text-white"><Sparkles className="h-3.5 w-3.5" strokeWidth={2} /></span>;
    }
  };

  const TABS: { id: FilterTab; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'quran', label: 'Quran' },
    { id: 'hadith', label: 'Hadith' },
    { id: 'articles', label: 'Articles' },
    { id: 'history', label: 'History' },
    { id: 'duas', label: 'Duas' },
    { id: 'durood', label: 'Durood' },
    { id: 'kalma', label: 'Kalmas' },
    { id: 'namaz', label: 'Namaz' },
    { id: 'names', label: 'Names' },
    { id: 'eids', label: 'Eids' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Noor"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-12 backdrop-blur-xs sm:pt-20"
    >
      <button
        type="button"
        aria-label="Close search"
        onClick={() => setSearchOpen(false)}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] shadow-2xl dark:border-[#273430] dark:bg-[#141C19]">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[#E0E6E2] px-4 py-3.5 dark:border-[#273430]">
          <Search className="h-5 w-5 shrink-0 text-[#52625B] dark:text-[#9AA9A2]" strokeWidth={1.8} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Surah, verse (e.g. 2:255), Hadith, History, Dua, or Urdu..."
            className="w-full bg-transparent text-sm text-[#17211D] placeholder:text-[#788780] focus:outline-none sm:text-base dark:text-[#EAF0EC] dark:placeholder:text-[#6E7E78]"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#52625B] hover:bg-[#F0F3F0] cursor-pointer dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Category filter tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-[#E0E6E2] bg-[#F8F9F7] px-3 py-2 dark:border-[#273430] dark:bg-[#101715]">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === t.id
                  ? 'bg-[#FFFFFF] text-[#1D6A5F] shadow-xs dark:bg-[#1D2724] dark:text-[#55A99B]'
                  : 'text-[#52625B] hover:text-[#17211D] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#EDF1EE] dark:divide-[#202B27]">
          {query.trim().length >= 2 && (
            <>
              <button
                type="button"
                onClick={() => {
                  try {
                    sessionStorage.setItem('noor_pending_ai_prompt', query.trim());
                  } catch {
                    // ignore
                  }
                  window.dispatchEvent(new CustomEvent('noor:ask-ai', { detail: query.trim() }));
                  navigate({ page: 'youtube-ai' });
                  setSearchOpen(false);
                }}
                className="flex w-full items-center justify-between gap-4 bg-[#EEF5F2] px-4 py-3 text-left transition-colors hover:bg-[#E1ECE7] cursor-pointer dark:bg-[#15241F] dark:hover:bg-[#1B2E28]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#1D6A5F] dark:text-[#6CC0B1]" strokeWidth={1.9} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#1D6A5F] dark:text-[#74C5B6]">
                      Ask Noor AI about &ldquo;{query.trim()}&rdquo;
                    </p>
                    <p className="truncate text-xs text-[#52625B] dark:text-[#9AA9A2]">
                      Get a detailed Islamic &amp; scientific answer with visuals
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#1D6A5F] dark:text-[#6CC0B1]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate({ page: 'history-search', query: query.trim() });
                  setSearchOpen(false);
                }}
                className="flex w-full items-center justify-between gap-4 bg-[#F5F8F6] px-4 py-3 text-left transition-colors hover:bg-[#EAF1EC] cursor-pointer dark:bg-[#17221E] dark:hover:bg-[#1F2D28]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Search className="h-4 w-4 shrink-0 text-[#1D6A5F] dark:text-[#55A99B]" strokeWidth={1.9} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#1D6A5F] dark:text-[#55A99B]">
                    Open Topic Page for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="truncate text-xs text-[#52625B] dark:text-[#9AA9A2]">
                    Cross-referenced Prophets, History, Quran, Hadith &amp; Duas
                  </p>
                </div>
              </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#1D6A5F] dark:text-[#55A99B]" />
              </button>
            </>
          )}
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]">
                No matches found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#52625B] dark:text-[#9AA9A2]">
                Try a Prophet name (e.g. Adam, Musa), verse like 2:255, Hadith like Bukhari 1, or keywords like Sabr, Mercy, or Hijrah.
              </p>
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  navigate(item.route);
                  setSearchOpen(false);
                }}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[#F3F6F4] cursor-pointer dark:hover:bg-[#1A2420]"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 shrink-0">{iconFor(item.category)}</div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#17211D] dark:text-[#EAF0EC]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[#52625B] dark:text-[#9AA9A2]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {item.arabic && (
                    <span className="hidden max-w-[120px] truncate font-arabic text-base text-[#52625B] sm:inline dark:text-[#9AA9A2]">
                      {item.arabic}
                    </span>
                  )}
                  <ArrowRight className="h-4 w-4 text-[#8B9992]" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
