import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Globe,
  Search,
  Share2,
} from 'lucide-react';
import { BookmarkButton } from '../components/BookmarkButton';
import { useApp } from '../context/AppContext';
import {
  ARTICLE_CATEGORIES,
  ARTICLES_DATA,
  countArticleWords,
  getArticleBySlug,
  getTodayFeaturedArticle,
  type ArticleCategory,
} from '../data/articlesData';

export const ArticlesIndexPage: React.FC = () => {
  const { navigate } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ArticleCategory>('All');

  const todayArticle = useMemo(() => getTodayFeaturedArticle(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES_DATA.filter((art) => {
      if (category !== 'All' && art.category !== category) return false;
      if (!q) return true;
      return (
        art.en.title.toLowerCase().includes(q) ||
        art.en.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q) ||
        art.ur.title.includes(q) ||
        art.ur.excerpt.includes(q) ||
        art.categoryUr.includes(q)
      );
    });
  }, [query, category]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">Articles</span>
      </nav>

      <header className="border-b border-[#E0E6E2] pb-7 dark:border-[#273430]">
        <p className="stylish-kicker text-sm text-[#1D6A5F] dark:text-[#55A99B]">
          Permanent Bilingual Archive · English &amp; اردو
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-[#17211D] sm:text-5xl dark:text-[#EAF0EC]">
          Islamic Science &amp; Reflection Articles
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
          Every daily topic rotates across the Quran, Hadith, universe, human hormones, sleep, fasting, healing, and oceans — and stays saved forever as two separate permanent pages: one in English and one in Urdu.
        </p>
      </header>

      {/* Today's Featured Article */}
      <section className="mt-8 rounded-2xl border border-[#1D6A5F]/25 bg-[#F1F7F4] p-5 sm:p-7 dark:border-[#55A99B]/30 dark:bg-[#14221E]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#1D6A5F] dark:text-[#7AC6B9]">
          <span>Today&apos;s Featured · {todayArticle.category}</span>
          <span dir="rtl" className="font-urdu text-sm">{todayArticle.categoryUr}</span>
        </div>

        <p dir="rtl" className="mt-4 break-words text-right font-arabic text-2xl leading-[2] text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
          {todayArticle.arabicBanner}
        </p>

        <h2 className="mt-3 break-words font-display text-2xl font-semibold leading-snug text-[#17211D] sm:text-3xl dark:text-[#EAF0EC]">
          {todayArticle.en.title}
        </h2>
        <p dir="rtl" className="mt-2 break-words text-right font-urdu text-lg leading-[2] text-[#24322C] dark:text-[#D3DDD8]">
          {todayArticle.ur.title}
        </p>
        <p className="mt-2 break-words text-sm leading-relaxed text-[#35463E] dark:text-[#B9C8C1]">
          {todayArticle.en.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate({ page: 'article-detail', slug: todayArticle.slug, lang: 'en' })}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D6A5F] px-4 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
          >
            <span>Read in English</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'article-detail', slug: todayArticle.slug, lang: 'ur' })}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#1D6A5F]/40 bg-[#FFFFFF] px-4 font-urdu text-sm font-medium text-[#1D6A5F] hover:bg-[#E7F2ED] cursor-pointer dark:border-[#55A99B]/40 dark:bg-[#161E1B] dark:text-[#7AC6B9]"
          >
            <span>اردو میں پڑھیں</span>
          </button>
        </div>
      </section>

      {/* Search & Topic Filter */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7F78]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search English or اردو topics..."
            className="h-10 w-full rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] pr-3 pl-9 text-sm text-[#17211D] placeholder:text-[#788780] focus:border-[#1D6A5F] focus:outline-none dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                category === cat
                  ? 'bg-[#1D6A5F] text-white dark:bg-[#2A7F72]'
                  : 'bg-[#EEF2EF] text-[#52625B] hover:text-[#17211D] dark:bg-[#18211E] dark:text-[#9AA9A2] dark:hover:text-[#EAF0EC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Permanent Archive List */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-8 text-center text-sm text-[#52625B] dark:border-[#273430] dark:bg-[#141C19] dark:text-[#9AA9A2]">
            No permanent articles matched &ldquo;{query}&rdquo;.
          </div>
        ) : (
          filtered.map((art) => (
            <article
              key={art.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-5 transition-colors hover:border-[#1D6A5F]/40 dark:border-[#273430] dark:bg-[#141C19] dark:hover:border-[#55A99B]/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#1D6A5F] dark:text-[#65BBA9]">
                  <span>{art.category}</span>
                  <span className="inline-flex items-center gap-1 text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
                    <Calendar className="h-3 w-3" />
                    {art.publishedDate}
                  </span>
                </div>

                <h3 className="mt-2 break-words font-display text-xl font-semibold leading-snug text-[#17211D] dark:text-[#EAF0EC]">
                  {art.en.title}
                </h3>
                <p dir="rtl" className="mt-1.5 break-words text-right font-urdu text-base leading-[1.9] text-[#2D3D36] dark:text-[#C8D4CE]">
                  {art.ur.title}
                </p>
                <p className="mt-2 break-words text-xs leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                  {art.en.excerpt}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EDF1EE] pt-3.5 dark:border-[#222E2A]">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'article-detail', slug: art.slug, lang: 'en' })}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#1D6A5F] px-3 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
                  >
                    <span>English Page</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'article-detail', slug: art.slug, lang: 'ur' })}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E0E6E2] bg-[#F8FAF8] px-3 font-urdu text-xs font-medium text-[#17211D] hover:bg-[#EEF4F1] cursor-pointer dark:border-[#273430] dark:bg-[#192320] dark:text-[#EAF0EC]"
                  >
                    <span>اردو صفحہ</span>
                  </button>
                </div>
                <span className="text-[11px] text-[#6B7B74] tabular-nums dark:text-[#869790]">
                  {art.en.readTime}
                </span>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
};

interface ArticleDetailPageProps {
  slug: string;
  lang: 'en' | 'ur';
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({ slug, lang }) => {
  const { navigate, showToast } = useApp();
  const isUrdu = lang === 'ur';

  const index = ARTICLES_DATA.findIndex((a) => a.slug === slug);
  const article = index >= 0 ? ARTICLES_DATA[index] : getArticleBySlug(slug);
  const prevArticle = index > 0 ? ARTICLES_DATA[index - 1] : null;
  const nextArticle = index >= 0 && index < ARTICLES_DATA.length - 1 ? ARTICLES_DATA[index + 1] : null;

  if (!article) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-base text-[#52625B] dark:text-[#9AA9A2]">Article not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'articles' })}
          className="mt-4 rounded-lg bg-[#1D6A5F] px-4 py-2 text-xs font-medium text-white cursor-pointer"
        >
          Back to All Articles
        </button>
      </main>
    );
  }

  const v = article[lang];
  const otherLang: 'en' | 'ur' = isUrdu ? 'en' : 'ur';
  const wordCount = countArticleWords(article, lang);
  const shareUrl = `${window.location.origin}/articles/${article.slug}/${lang}`;

  const handleShare = async () => {
    const payload = {
      title: v.title,
      text: `${v.title}\n\n${v.excerpt}`,
      url: shareUrl,
    };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch {
        // cancelled
      }
    }
    navigator.clipboard
      ?.writeText(`${v.title}\n${shareUrl}`)
      .then(() => showToast(isUrdu ? 'مضمون کا لنک کاپی ہو گیا' : 'Article link copied to share'))
      .catch(() => {});
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52625B] dark:text-[#9AA9A2]">
        <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={() => navigate({ page: 'articles' })} className="hover:text-[#1D6A5F] cursor-pointer dark:hover:text-[#55A99B]">
          Articles
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#17211D] dark:text-[#EAF0EC]">
          {isUrdu ? 'اردو' : 'English'}
        </span>
      </nav>

      {/* Dedicated Language Page Content */}
      <article
        dir={isUrdu ? 'rtl' : 'ltr'}
        lang={lang}
        className="rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 sm:p-10 dark:border-[#273430] dark:bg-[#141C19]"
      >
        {/* Top Metadata + Separate Language Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EE] pb-4 dark:border-[#222E2A]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#1D6A5F] dark:text-[#65BBA9]">
            <span className={isUrdu ? 'font-urdu text-sm' : ''}>
              {isUrdu ? article.categoryUr : article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
              {article.publishedDate}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#52625B] tabular-nums dark:text-[#9AA9A2]">
              {v.readTime} ({wordCount} {isUrdu ? 'الفاظ' : 'words'})
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'article-detail', slug: article.slug, lang: otherLang })}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1D6A5F]/35 bg-[#F1F7F4] px-3.5 text-xs font-medium text-[#1D6A5F] hover:bg-[#E4EFEA] cursor-pointer dark:border-[#55A99B]/35 dark:bg-[#192823] dark:text-[#7AC6B9] ${
              otherLang === 'ur' ? 'font-urdu text-sm' : ''
            }`}
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span>{otherLang === 'ur' ? 'اردو ورژن پڑھیں' : 'Read English Page'}</span>
          </button>
        </div>

        {/* Title & Subtitle */}
        <header className="pt-6 pb-7">
          <h1
            className={`break-words font-semibold text-[#17211D] dark:text-[#EAF0EC] ${
              isUrdu
                ? 'font-urdu text-3xl leading-[1.85] sm:text-4xl sm:leading-[1.9]'
                : 'font-display text-3xl leading-tight tracking-tight sm:text-5xl'
            }`}
          >
            {v.title}
          </h1>
          <p
            className={`mt-3 break-words text-[#52625B] dark:text-[#9AA9A2] ${
              isUrdu ? 'font-urdu text-lg leading-[2]' : 'text-base leading-relaxed sm:text-lg'
            }`}
          >
            {v.subtitle}
          </p>

          <p
            dir="rtl"
            className="mt-6 rounded-xl border border-[#1D6A5F]/20 bg-[#F4F8F6] px-4 py-5 text-center font-arabic text-2xl leading-[2.1] text-[#1D6A5F] sm:text-3xl dark:border-[#55A99B]/20 dark:bg-[#101A17] dark:text-[#7AC6B9]"
          >
            {article.arabicBanner}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() =>
                navigate({
                  page: 'ayah',
                  surahId: article.featuredRef.surahId,
                  ayahNumber: article.featuredRef.ayahNumber,
                })
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E0E6E2] bg-[#F8FAF8] px-3 text-xs font-medium text-[#1D6A5F] hover:bg-[#EEF4F1] cursor-pointer dark:border-[#273430] dark:bg-[#101816] dark:text-[#65BBA9]"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span className={isUrdu ? 'font-urdu text-sm' : ''}>
                {isUrdu ? article.featuredRef.labelUr : article.featuredRef.label}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D6A5F] px-3.5 text-xs font-medium text-white hover:bg-[#155249] cursor-pointer dark:bg-[#2A7F72]"
              >
                <Share2 className="h-3.5 w-3.5 shrink-0" />
                <span>{isUrdu ? 'شیئر کریں' : 'Share'}</span>
              </button>
              <BookmarkButton
                bookmarkKey={`article:${article.slug}:${lang}`}
                type="article"
                title={v.title}
                subtitle={isUrdu ? article.categoryUr : article.category}
                path={`/articles/${article.slug}/${lang}`}
                showLabel
              />
            </div>
          </div>
        </header>

        {/* Body Sections */}
        <div className="space-y-8 border-t border-[#EDF1EE] pt-7 dark:border-[#222E2A]">
          {v.sections.map((section) => (
            <section key={section.heading}>
              <h2
                className={`break-words font-semibold text-[#17211D] dark:text-[#EAF0EC] ${
                  isUrdu
                    ? 'font-urdu text-2xl leading-[1.9]'
                    : 'font-display text-2xl leading-snug sm:text-3xl'
                }`}
              >
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((p, pi) => (
                  <p
                    key={pi}
                    className={`break-words text-[#24322C] dark:text-[#D3DDD8] ${
                      isUrdu
                        ? 'font-urdu text-lg leading-[2.2]'
                        : 'text-[15.5px] leading-[1.85] sm:text-base'
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Key Takeaways */}
        <aside className="mt-10 rounded-2xl border border-[#9A7D43]/30 bg-[#FBF7EE] p-5 sm:p-6 dark:border-[#CFAF6E]/25 dark:bg-[#1F1C14]">
          <h3
            className={`font-semibold text-[#705926] dark:text-[#E2C88C] ${
              isUrdu ? 'font-urdu text-xl' : 'font-display text-2xl'
            }`}
          >
            {isUrdu ? 'اہم نکات' : 'Key Takeaways'}
          </h3>
          <ul className="mt-3 space-y-2.5">
            {v.keyTakeaways.map((tip, i) => (
              <li
                key={i}
                className={`flex items-start gap-2.5 break-words text-[#3D3422] dark:text-[#DFD4BC] ${
                  isUrdu ? 'font-urdu text-base leading-[2]' : 'text-sm leading-relaxed'
                }`}
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A7D43] dark:bg-[#CFAF6E]" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </aside>
      </article>

      {/* Previous / Next Permanent Articles */}
      <nav aria-label="Article navigation" className="mt-8 flex items-stretch justify-between gap-2.5 border-t border-[#E0E6E2] pt-6 dark:border-[#273430]">
        {prevArticle ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'article-detail', slug: prevArticle.slug, lang })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-left text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className={`break-words ${isUrdu ? 'font-urdu text-right text-sm' : ''}`}>
              {prevArticle[lang].title}
            </span>
          </button>
        ) : (
          <span />
        )}

        {nextArticle ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'article-detail', slug: nextArticle.slug, lang })}
            className="inline-flex min-h-[44px] min-w-0 max-w-[49%] items-center gap-2 rounded-lg border border-[#E0E6E2] bg-[#FFFFFF] px-3 py-2 text-right text-xs font-medium leading-snug text-[#17211D] hover:bg-[#F0F3F0] cursor-pointer dark:border-[#273430] dark:bg-[#161E1B] dark:text-[#EAF0EC]"
          >
            <span className={`break-words ${isUrdu ? 'font-urdu text-sm' : ''}`}>
              {nextArticle[lang].title}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
};
