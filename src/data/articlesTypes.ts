export type ArticleCategory =
  | 'Universe & Astronomy'
  | 'Hormones & Salah'
  | 'Sleep & Sunnah'
  | 'Fasting & Healing'
  | 'Oceans & Creation'
  | 'Brain & Gratitude'
  | 'Prophetic Medicine'
  | 'Astrophysics & Quran';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleLangVersion {
  title: string;
  subtitle: string;
  excerpt: string;
  readTime: string;
  sections: ArticleSection[];
  keyTakeaways: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface IslamicArticle {
  slug: string;
  publishedDate: string; // Permanent ISO date (never removed!)
  category: ArticleCategory;
  categoryUr: string;
  arabicBanner: string;
  featuredRef: {
    surahId: number;
    ayahNumber: number;
    label: string;
    labelUr: string;
  };
  en: ArticleLangVersion;
  ur: ArticleLangVersion;
}
