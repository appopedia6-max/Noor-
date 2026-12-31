export interface HistoryKeyTopic {
  slug: string;
  label: string;
  urduLabel: string;
  summaryEn: string;
  summaryUr: string;
  keywords: string[];
}

export const HISTORY_KEYS: HistoryKeyTopic[] = [
  {
    slug: 'patience-sabr',
    label: 'Patience (Sabr)',
    urduLabel: 'صبر و استقامت',
    summaryEn: 'How the prophets met delay, sorrow, and opposition with serene perseverance and unwavering hope.',
    summaryUr: 'انبیاء کرامؑ نے مشکلات اور آزمائشوں میں صبرِ جمیل اور ثابت قدمی کا کیسا اعلیٰ نمونہ پیش کیا۔',
    keywords: ['patience', 'sabr', 'endurance', 'hardship', 'ease', 'صبر'],
  },
  {
    slug: 'forgiveness-tawbah',
    label: 'Forgiveness & Tawbah',
    urduLabel: 'توبہ و مغفرت',
    summaryEn: 'From Hazrat Adam\'s first prayer to Hazrat Yusuf\'s mercy toward his brothers — the enduring open door of Divine pardon.',
    summaryUr: 'حضرت آدمؑ کی دعا سے حضرت یوسفؑ کی معافی تک — اللہ کی رحمت اور توبہ کا کھلا دروازہ۔',
    keywords: ['forgive', 'forgiveness', 'tawbah', 'repentance', 'pardon', 'توبہ', 'معاف'],
  },
  {
    slug: 'tawakkul-trust',
    label: 'Trust in Allah (Tawakkul)',
    urduLabel: 'توکل علی اللہ',
    summaryEn: 'Careful preparation joined with peaceful reliance on Allah inside Cave Thawr, the parted sea, and the fire of Ibrahim.',
    summaryUr: 'پوری کوشش کے بعد معاملات اللہ کے سپرد کر دینا — غارِ ثور سے حضرت ابراہیمؑ کی آگ تک۔',
    keywords: ['trust', 'tawakkul', 'reliance', 'grieve', 'protection', 'توکل'],
  },
  {
    slug: 'mercy-rahmah',
    label: 'Mercy & Compassion',
    urduLabel: 'رحمت و شفقت',
    summaryEn: 'Compassion toward humanity, parents, neighbors, and creation as the hallmark of prophetic faith.',
    summaryUr: 'انسانوں، والدین، کمزوروں اور تمام مخلوقات کے ساتھ رحم دلی ایمان کی پہچان ہے۔',
    keywords: ['mercy', 'rahmah', 'compassion', 'kind', 'smile', 'رحم'],
  },
  {
    slug: 'knowledge-ilm',
    label: 'Knowledge & Wisdom',
    urduLabel: 'علم و حکمت',
    summaryEn: 'From "Iqra" in Cave Hira to the luminous libraries of Baghdad and Cordoba — honoring reading and inquiry.',
    summaryUr: 'غارِ حراء کے پہلے لفظ "اقرأ" سے بیت الحکمت اور قرطبہ تک علم و تحقیق کا سفر۔',
    keywords: ['knowledge', 'ilm', 'wisdom', 'read', 'science', 'book', 'علم'],
  },
  {
    slug: 'justice-adl',
    label: 'Justice & Fairness',
    urduLabel: 'عدل و انصاف',
    summaryEn: 'Honest trade, impartial laws, and standing for the vulnerable from Shu\'ayb (AS) to the Charter of Madinah.',
    summaryUr: 'حضرت شعیبؑ کے ناپ تول کے انصاف سے میثاقِ مدینہ کے مساوی حقوق تک۔',
    keywords: ['justice', 'adl', 'fair', 'honest', 'charter', 'انصاف'],
  },
  {
    slug: 'gratitude-shukr',
    label: 'Gratitude (Shukr)',
    urduLabel: 'شکر گزاری',
    summaryEn: 'Remembering the Giver amidst blessings and recognizing quiet daily favors.',
    summaryUr: 'نعمتوں میں اللہ کا شکر ادا کرنا اور ہر حال میں دل کو راضی رکھنا۔',
    keywords: ['gratitude', 'shukr', 'thankful', 'blessing', 'praise', 'شکر'],
  },
  {
    slug: 'honesty-sidq',
    label: 'Truthfulness (Sidq)',
    urduLabel: 'سچائی و دیانت',
    summaryEn: 'Honest words, kept promises, and trustworthiness as foundations of prophetic character.',
    summaryUr: 'سچائی، وعدہ کی پابندی اور امانت داری نبوی کردار کی بنیاد ہیں۔',
    keywords: ['truth', 'honest', 'sidq', 'promise', 'trustworthy', 'سچائی'],
  },
  {
    slug: 'sacred-kaaba',
    label: 'The Sacred Kaaba',
    urduLabel: 'خانہ کعبہ کی تاریخ',
    summaryEn: 'From Ibrahim and Ismail raising its foundations to Makkah becoming the spiritual heart of prayer.',
    summaryUr: 'حضرت ابراہیمؑ اور اسماعیلؑ کی تعمیرِ کعبہ سے حرمین شریفین کی ابدی برکتوں تک۔',
    keywords: ['kaaba', 'makkah', 'hajj', 'zamzam', 'ibrahim', 'کعبہ'],
  },
  {
    slug: 'al-aqsa-jerusalem',
    label: 'Jerusalem & Al-Aqsa',
    urduLabel: 'بیت المقدس اور اقصیٰ',
    summaryEn: 'The blessed land walked by Dawud, Sulayman, Zakariyya, Yahya, Isa, and honored in the Night Journey.',
    summaryUr: 'انبیاء کرامؑ کی سرزمین جس کی برکتیں قرآن اور تاریخ میں نمایاں ہیں۔',
    keywords: ['jerusalem', 'aqsa', 'quds', 'dawud', 'sulayman', 'isa', 'اقصیٰ'],
  },
  {
    slug: 'revelation-iqra',
    label: 'First Revelation (Iqra)',
    urduLabel: 'پہلی وحی اور اقرأ',
    summaryEn: 'The serene Ramadan night inside Cave Hira when the Quran began descending as light for humanity.',
    summaryUr: 'رمضان کی وہ مبارک رات جب غارِ حراء میں قرآن مجید کے نزول کا آغاز ہوا۔',
    keywords: ['revelation', 'iqra', 'hira', 'ramadan', 'quran', 'وحی'],
  },
  {
    slug: 'hijrah',
    label: 'The Hijrah to Madinah',
    urduLabel: 'ہجرتِ مدینہ',
    summaryEn: 'The turning point of faith that birthed the Islamic calendar, Quba, and the brotherhood of Madinah.',
    summaryUr: 'مکہ سے مدینہ کا سفر جس نے اسلامی کیلنڈر اور ایک مثالی معاشرے کی بنیاد رکھی۔',
    keywords: ['hijrah', 'madinah', 'migration', 'thawr', 'ansar', 'ہجرت'],
  },
  {
    slug: 'preservation-quran',
    label: 'Preservation of the Quran',
    urduLabel: 'حفاظت و تدوینِ قرآن',
    summaryEn: 'How living memory and meticulous written verification preserved every word of revelation.',
    summaryUr: 'حفاظ اور کاتبینِ وحی کی بے مثال احتیاط سے قرآن کی ابدی حفاظت۔',
    keywords: ['preservation', 'mushaf', 'abu bakr', 'uthman', 'zayd', 'تدوین'],
  },
  {
    slug: 'family-parents',
    label: 'Family & Parents',
    urduLabel: 'والدین اور خاندان',
    summaryEn: 'Honoring mothers and fathers, nurturing gentle homes, and praying for righteous children.',
    summaryUr: 'والدین کی خدمت، محبت بھرا گھرانہ اور نیک اولاد کے لیے دعائیں۔',
    keywords: ['parent', 'mother', 'father', 'family', 'children', 'والدین'],
  },
  {
    slug: 'brotherhood',
    label: 'Brotherhood & Community',
    urduLabel: 'اخوت و بھائی چارہ',
    summaryEn: 'Loving for one\'s neighbor and fellow believer what you love for yourself, modeled in Madinah.',
    summaryUr: 'ایک دوسرے کا سہارا بننا، مسکرانا اور دوسروں کے لیے بھلائی پسند کرنا۔',
    keywords: ['brother', 'brotherhood', 'community', 'neighbor', 'ansar', 'اخوت'],
  },
  {
    slug: 'sincerity-ikhlas',
    label: 'Sincerity (Ikhlas)',
    urduLabel: 'اخلاص اور نیت',
    summaryEn: 'Purifying intention before every deed so quiet unseen kindness shines brightest.',
    summaryUr: 'ہر عمل میں صرف اللہ کی رضا کی نیت رکھنا اور دل کو دکھاوے سے پاک کرنا۔',
    keywords: ['sincerity', 'ikhlas', 'intention', 'heart', 'pure', 'اخلاص'],
  },
  {
    slug: 'prayer-salah',
    label: 'Prayer & Remembrance',
    urduLabel: 'نماز اور ذکرِ الٰہی',
    summaryEn: 'How every prophet anchored their community in steady prayer, stillness, and remembrance of Allah.',
    summaryUr: 'نماز اور ذکر دلوں کے اطمینان اور تمام انبیاء کی مشترکہ تعلیم ہے۔',
    keywords: ['prayer', 'salah', 'remembrance', 'dhikr', 'mosque', 'نماز'],
  },
  {
    slug: 'ark-of-nuh',
    label: 'The Ark & Renewal',
    urduLabel: 'کشتیِ نوحؑ اور نئی ابتدا',
    summaryEn: 'Steady faith through mockery and storm leading to mercy and renewal on Mount Judi.',
    summaryUr: 'طوفان کے باوجود اللہ کے وعدے پر یقین اور نئی بابرکت شروعات۔',
    keywords: ['ark', 'flood', 'judi', 'nuh', 'کشتی'],
  },
  {
    slug: 'fasting-ramadan',
    label: 'Fasting & Self-Discipline',
    urduLabel: 'روزہ اور تقویٰ',
    summaryEn: 'From Sawm Dawud to the blessed month of Ramadan — cultivating quiet empathy and gratitude.',
    summaryUr: 'روزہ انسان میں صبر، تقویٰ اور دوسروں کے دکھ کا احساس پیدا کرتا ہے۔',
    keywords: ['fast', 'fasting', 'ramadan', 'qadr', 'روزہ'],
  },
  {
    slug: 'prophetic-manners',
    label: 'Prophetic Manners (Akhlaq)',
    urduLabel: 'اخلاقِ نبوی ﷺ',
    summaryEn: 'Measured speech, controlling anger, gentle smiles, and unwavering kindness in everyday life.',
    summaryUr: 'نرم گفتاری، غصہ ضبط کرنا، مسکراہٹ اور خوش اخلاقی سیرتِ نبوی کا نچوڑ ہیں۔',
    keywords: ['character', 'manner', 'anger', 'smile', 'speech', 'akhlaq', 'اخلاق'],
  },
];

export function getHistoryKeyBySlug(slug: string): HistoryKeyTopic | undefined {
  return HISTORY_KEYS.find((k) => k.slug === slug);
}
