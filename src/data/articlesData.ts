import { ARTICLES_PART_1 } from './articlesDataPart1';
import { ARTICLES_PART_2 } from './articlesDataPart2';
import type { ArticleCategory, IslamicArticle } from './articlesTypes';
import { getTodayDates } from '../lib/islamicDate';

export type { ArticleCategory, IslamicArticle, ArticleLangVersion, ArticleSection } from './articlesTypes';

// Permanent archive: articles are NEVER removed — each stays forever on its own /articles/:slug/en and /articles/:slug/ur URLs.
export const ARTICLES_DATA: IslamicArticle[] = [
  ...ARTICLES_PART_2.slice().reverse(), // newest first (iron-from-the-heavens on 2027-01-01)
  ...ARTICLES_PART_1.slice().reverse(),
];

export const ARTICLE_CATEGORIES: ('All' | ArticleCategory)[] = [
  'All',
  'Astrophysics & Quran',
  'Prophetic Medicine',
  'Brain & Gratitude',
  'Oceans & Creation',
  'Fasting & Healing',
  'Sleep & Sunnah',
  'Hormones & Salah',
  'Universe & Astronomy',
];

export function getArticleBySlug(slug: string): IslamicArticle | undefined {
  return ARTICLES_DATA.find((a) => a.slug === slug);
}

export function getTodayFeaturedArticle(): IslamicArticle {
  const today = getTodayDates();
  return ARTICLES_DATA[today.dayOfYear % ARTICLES_DATA.length];
}

export function countArticleWords(article: IslamicArticle, lang: 'en' | 'ur'): number {
  const v = article[lang];
  const combined = [
    v.title,
    v.subtitle,
    v.excerpt,
    ...v.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ...v.keyTakeaways,
  ].join(' ');
  return combined.trim().split(/\s+/).filter(Boolean).length;
}
