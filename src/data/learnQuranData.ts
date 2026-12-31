export interface ArabicLetter {
  order: number;
  letter: string;
  nameEn: string;
  nameUr: string;
  soundHint: string;
  makhrajEn: string;
  makhrajUr: string;
  forms: { isolated: string; initial: string; medial: string; final: string };
}

export const ARABIC_ALPHABET: ArabicLetter[] = [
  { order: 1, letter: 'ا', nameEn: 'Alif', nameUr: 'الف', soundHint: 'a / aa', makhrajEn: 'Empty space of mouth & throat (soft long vowel)', makhrajUr: 'منہ کا خالی حصہ (مد کے وقت)', forms: { isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا' } },
  { order: 2, letter: 'ب', nameEn: 'Ba', nameUr: 'با', soundHint: 'b', makhrajEn: 'Pressing the inner wet part of both lips', makhrajUr: 'دونوں ہونٹوں کا تر حصہ ملا کر', forms: { isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب' } },
  { order: 3, letter: 'ت', nameEn: 'Ta', nameUr: 'تا', soundHint: 't (soft)', makhrajEn: 'Tip of tongue against upper front gum line', makhrajUr: 'زبان کی نوک اوپر والے دانتوں کی جڑ سے', forms: { isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت' } },
  { order: 4, letter: 'ث', nameEn: 'Tha', nameUr: 'ثا', soundHint: 'th (soft, like "think")', makhrajEn: 'Tip of tongue touching edge of upper front teeth', makhrajUr: 'زبان کی نوک اوپر کے سامنے کے دانتوں کے کنارے سے', forms: { isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث' } },
  { order: 5, letter: 'ج', nameEn: 'Jeem', nameUr: 'جیم', soundHint: 'j', makhrajEn: 'Middle of tongue touching the hard palate', makhrajUr: 'زبان کا درمیانی حصہ اوپر کے تالو سے', forms: { isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج' } },
  { order: 6, letter: 'ح', nameEn: 'Ha', nameUr: 'حا', soundHint: 'h (crisp, from middle throat)', makhrajEn: 'Middle of the throat with clean breath', makhrajUr: 'حلق کے درمیانی حصے سے صاف آواز', forms: { isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح' } },
  { order: 7, letter: 'خ', nameEn: 'Kha', nameUr: 'خا', soundHint: 'kh (heavy, deep)', makhrajEn: 'Top part of the throat closest to mouth', makhrajUr: 'حلق کے اوپری حصے سے موٹی آواز', forms: { isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ' } },
  { order: 8, letter: 'د', nameEn: 'Dal', nameUr: 'دال', soundHint: 'd (soft)', makhrajEn: 'Tip of tongue against base of upper front teeth', makhrajUr: 'زبان کی نوک اوپر کے دانتوں کی جڑ سے', forms: { isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد' } },
  { order: 9, letter: 'ذ', nameEn: 'Dhal', nameUr: 'ذال', soundHint: 'th (voiced, like "this")', makhrajEn: 'Tip of tongue touching edge of upper front teeth', makhrajUr: 'زبان کی نوک اوپر کے دانتوں کے کنارے سے (نرم)', forms: { isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ' } },
  { order: 10, letter: 'ر', nameEn: 'Ra', nameUr: 'را', soundHint: 'r (rolled lightly)', makhrajEn: 'Tip of tongue tapping upper gum ridge', makhrajUr: 'زبان کی نوک کا کنارہ اوپر کے تالو سے', forms: { isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر' } },
  { order: 11, letter: 'ز', nameEn: 'Zay', nameUr: 'زا', soundHint: 'z (buzzing)', makhrajEn: 'Tip of tongue near lower incisors with gentle whistle', makhrajUr: 'زبان کی نوک نیچے کے دانتوں کے قریب سے سیٹی کی ہلکی آواز', forms: { isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز' } },
  { order: 12, letter: 'س', nameEn: 'Seen', nameUr: 'سین', soundHint: 's', makhrajEn: 'Tip of tongue behind lower front teeth', makhrajUr: 'زبان کی نوک نیچے کے دانتوں سے لگ کر باریک آواز', forms: { isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس' } },
  { order: 13, letter: 'ش', nameEn: 'Sheen', nameUr: 'شین', soundHint: 'sh', makhrajEn: 'Middle of tongue with spread air (Tafashshi)', makhrajUr: 'زبان کا درمیان تالو سے ہوا پھیل کر', forms: { isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش' } },
  { order: 14, letter: 'ص', nameEn: 'Sad', nameUr: 'صاد', soundHint: 'S (heavy)', makhrajEn: 'Heavy raised back tongue with s-whistle', makhrajUr: 'زبان کے پچھلے حصے کو اوپر اٹھا کر موٹا "ص"', forms: { isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص' } },
  { order: 15, letter: 'ض', nameEn: 'Dad', nameUr: 'ضاد', soundHint: 'D (heavy side)', makhrajEn: 'Side edge of tongue pressing upper molars', makhrajUr: 'زبان کی کروٹ اوپر کی داڑھوں سے لگا کر', forms: { isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض' } },
  { order: 16, letter: 'ط', nameEn: 'Taa', nameUr: 'طا', soundHint: 'T (heavy)', makhrajEn: 'Tip of tongue on upper gum with raised back tongue', makhrajUr: 'زبان کی نوک دانتوں کی جڑ سے موٹی آواز میں', forms: { isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط' } },
  { order: 17, letter: 'ظ', nameEn: 'Zaa', nameUr: 'ظا', soundHint: 'Z (heavy th)', makhrajEn: 'Tip of tongue at upper teeth edge, full mouth sound', makhrajUr: 'زبان کی نوک دانتوں کے کنارے سے موٹی آواز', forms: { isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ' } },
  { order: 18, letter: 'ع', nameEn: 'Ayn', nameUr: 'عین', soundHint: 'deep \'a (throat)', makhrajEn: 'Middle of throat gently constricted', makhrajUr: 'حلق کے درمیانی حصے سے گہری آواز', forms: { isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع' } },
  { order: 19, letter: 'غ', nameEn: 'Ghayn', nameUr: 'غین', soundHint: 'gh (French r)', makhrajEn: 'Top of throat with soft gargle', makhrajUr: 'حلق کے اوپری حصے سے بھاری آواز', forms: { isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ' } },
  { order: 20, letter: 'ف', nameEn: 'Fa', nameUr: 'فا', soundHint: 'f', makhrajEn: 'Upper front teeth gently touching inner lower lip', makhrajUr: 'اوپر کے دانت نیچے کے ہونٹ کے اندرونی حصے سے', forms: { isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف' } },
  { order: 21, letter: 'ق', nameEn: 'Qaf', nameUr: 'قاف', soundHint: 'Q (deep back)', makhrajEn: 'Deepest back of tongue against soft palate', makhrajUr: 'زبان کی جڑ نرم تالو سے لگا کر موٹا "ق"', forms: { isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق' } },
  { order: 22, letter: 'ك', nameEn: 'Kaf', nameUr: 'کاف', soundHint: 'k (light)', makhrajEn: 'Back of tongue just forward of Qaf', makhrajUr: 'قاف سے تھوڑا آگے زبان تالو سے ملا کر باریک "ک"', forms: { isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك' } },
  { order: 23, letter: 'ل', nameEn: 'Lam', nameUr: 'لام', soundHint: 'l', makhrajEn: 'Front edge of tongue touching upper gums', makhrajUr: 'زبان کا اگلا کنارہ اوپر کے مسوڑھوں سے', forms: { isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل' } },
  { order: 24, letter: 'م', nameEn: 'Meem', nameUr: 'میم', soundHint: 'm', makhrajEn: 'Closing both outer dry lips together', makhrajUr: 'دونوں ہونٹوں کا خشک حصہ ملا کر', forms: { isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم' } },
  { order: 25, letter: 'ن', nameEn: 'Noon', nameUr: 'نون', soundHint: 'n', makhrajEn: 'Tip of tongue on upper gum with nasal flow', makhrajUr: 'زبان کی نوک اوپر کے مسوڑھوں سے ہلکی ناک کی آواز کے ساتھ', forms: { isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن' } },
  { order: 26, letter: 'و', nameEn: 'Waw', nameUr: 'واؤ', soundHint: 'w / oo', makhrajEn: 'Rounding both lips smoothly', makhrajUr: 'دونوں ہونٹ گول کر کے', forms: { isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو' } },
  { order: 27, letter: 'ه', nameEn: 'Ha (soft)', nameUr: 'ہا (ہائے ہوز)', soundHint: 'h (deep soft)', makhrajEn: 'Bottom of throat (chest-level soft breath)', makhrajUr: 'حلق کے سب سے نچلے حصے سے نرم "ہ"', forms: { isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه' } },
  { order: 28, letter: 'ء', nameEn: 'Hamzah', nameUr: 'ہمزہ', soundHint: 'glottal stop', makhrajEn: 'Bottom of throat with a clean, crisp stop', makhrajUr: 'حلق کے نچلے حصے سے جھٹکے کے ساتھ صاف آواز', forms: { isolated: 'ء', initial: 'أ', medial: 'ـئـ', final: 'ـؤ' } },
  { order: 29, letter: 'ي', nameEn: 'Ya', nameUr: 'یا', soundHint: 'y / ee', makhrajEn: 'Middle of tongue raised toward palate', makhrajUr: 'زبان کے درمیانی حصے کو اوپر اٹھا کر', forms: { isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي' } },
];

export interface LearnLessonMeta {
  slug: string;
  order: number;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
}

export const LEARN_LESSONS: LearnLessonMeta[] = [
  { slug: 'alphabet', order: 1, titleEn: 'Arabic Alphabet (A to Z)', titleUr: 'حروفِ تہجی (الف تا یا)', subtitleEn: 'All 29 letters with audio, Makhraj & joined shapes' },
  { slug: 'harakaat', order: 2, titleEn: 'Harakat (Zabar, Zer, Pesh)', titleUr: 'حرکات (زبر، زیر، پیش)', subtitleEn: 'Short vowel sounds with tap-to-hear audio examples' },
  { slug: 'tanween-sukoon', order: 3, titleEn: 'Tanween & Sukoon (Jazm)', titleUr: 'تنوین اور سکون (جزم)', subtitleEn: 'Double vowels (an, in, un) & joining silent letters' },
  { slug: 'shaddah-madd', order: 4, titleEn: 'Tashdeed & Madd (Stretching)', titleUr: 'تشدید، مد اور کھڑی حرکات', subtitleEn: 'Emphasized doubled letters & elongated vowel rules' },
  { slug: 'tajweed', order: 5, titleEn: 'Core Tajweed Rules', titleUr: 'بنیادی تجوید کے قواعد', subtitleEn: 'Izhar, Idgham, Iqlab, Ikhfa, Ghunnah & Qalqalah' },
  { slug: 'surah-structure', order: 6, titleEn: 'Proper Structure to Read a Surah', titleUr: 'سورت پڑھنے کا صحیح طریقہ اور ترتیب', subtitleEn: 'Step-by-step etiquette, pause marks (Waqf) & Qari audio' },
];

export interface SoundExample {
  arabic: string;
  translit: string;
  note: string;
}

export const HARAKAAT_EXAMPLES: { title: string; urdu: string; descEn: string; descUr: string; examples: SoundExample[] }[] = [
  {
    title: 'Fatha (Zabar) — َ',
    urdu: 'زبر',
    descEn: 'A short diagonal line placed above a letter. Gives a quick "a" sound (like "u" in "up").',
    descUr: 'حرف کے اوپر ترچھی لکیر — آواز کو ہلکا سا اوپر اٹھا کر پڑھتے ہیں۔',
    examples: [
      { arabic: 'بَ', translit: 'ba', note: 'Ba Zabar ba' },
      { arabic: 'تَ', translit: 'ta', note: 'Ta Zabar ta' },
      { arabic: 'كَتَبَ', translit: 'ka-ta-ba', note: 'He wrote' },
      { arabic: 'سَجَدَ', translit: 'sa-ja-da', note: 'He prostrated' },
    ],
  },
  {
    title: 'Kasra (Zer) — ِ',
    urdu: 'زیر',
    descEn: 'A short diagonal line placed below a letter. Gives a quick "i" sound (like "i" in "sit").',
    descUr: 'حرف کے نیچے ترچھی لکیر — آواز کو ہلکا سا نیچے گرا کر پڑھتے ہیں۔',
    examples: [
      { arabic: 'بِ', translit: 'bi', note: 'Ba Zer bi' },
      { arabic: 'تِ', translit: 'ti', note: 'Ta Zer ti' },
      { arabic: 'عَمِلَ', translit: '\'a-mi-la', note: 'He worked' },
      { arabic: 'حَمِدَ', translit: 'ha-mi-da', note: 'He praised' },
    ],
  },
  {
    title: 'Damma (Pesh) — ُ',
    urdu: 'پیش',
    descEn: 'A small waw-shaped mark above a letter. Gives a quick "u" sound (like "u" in "put").',
    descUr: 'حرف کے اوپر چھوٹی واؤ جیسی علامت — ہونٹ گول کر کے پڑھتے ہیں۔',
    examples: [
      { arabic: 'بُ', translit: 'bu', note: 'Ba Pesh bu' },
      { arabic: 'تُ', translit: 'tu', note: 'Ta Pesh tu' },
      { arabic: 'كُتُبُ', translit: 'ku-tu-bu', note: 'Books' },
      { arabic: 'رُسُلُ', translit: 'ru-su-lu', note: 'Messengers' },
    ],
  },
];

export const TANWEEN_SUKOON_GROUPS: { title: string; urdu: string; descEn: string; descUr: string; examples: SoundExample[] }[] = [
  {
    title: 'Tanween (Double Vowels) — ً  ٍ  ٌ',
    urdu: 'تنوین (دو زبر، دو زیر، دو پیش)',
    descEn: 'Adds a light nasal "n" sound at the end of a noun: -an (ً), -in (ٍ), -un (ٌ).',
    descUr: 'حرف کے آخر میں ہلکی "ن" کی آواز پیدا کرتی ہے: دو زبر (ان)، دو زیر (انِ/اِن)، دو پیش (اُن)۔',
    examples: [
      { arabic: 'بً', translit: 'ban', note: 'Two Zabar' },
      { arabic: 'بٍ', translit: 'bin', note: 'Two Zer' },
      { arabic: 'بٌ', translit: 'bun', note: 'Two Pesh' },
      { arabic: 'كِتَابٌ', translit: 'kitaabun', note: 'A book' },
      { arabic: 'حَكِيمًا', translit: 'hakeeman', note: 'All-Wise' },
    ],
  },
  {
    title: 'Sukoon (Jazm) — ْ',
    urdu: 'سکون / جزم',
    descEn: 'A small circle indicating no vowel on that letter — connect the previous vowel directly into it.',
    descUr: 'جس حرف پر جزم ہو وہ پچھلے متحرک حرف سے مل کر ایک ہی آواز میں پڑھا جاتا ہے۔',
    examples: [
      { arabic: 'أَبْ', translit: 'ab', note: 'Alif joins Ba' },
      { arabic: 'مِنْ', translit: 'min', note: 'From' },
      { arabic: 'قُلْ', translit: 'qul', note: 'Say' },
      { arabic: 'ٱلْحَمْدُ', translit: 'al-ham-du', note: 'All praise' },
    ],
  },
];

export const SHADDAH_MADD_GROUPS: { title: string; urdu: string; descEn: string; descUr: string; examples: SoundExample[] }[] = [
  {
    title: 'Tashdeed (Shaddah) — ّ',
    urdu: 'تشدید (شد)',
    descEn: 'Doubles a letter — pronounce it once stopping lightly, then immediately release with the vowel mark.',
    descUr: 'جس حرف پر تشدید ہو اسے دو بار پڑھا جاتا ہے: ایک بار پچھلے حرف سے مل کر اور دوسری بار اپنی حرکت کے ساتھ۔',
    examples: [
      { arabic: 'إِنَّ', translit: 'inna (hold ghunnah)', note: 'Indeed' },
      { arabic: 'رَبِّ', translit: 'rab-bi', note: 'My Lord' },
      { arabic: 'ٱللَّٰهَ', translit: 'Allaaha', note: 'Allah' },
      { arabic: 'مُحَمَّدٌ', translit: 'Mu-ham-ma-dun', note: 'Muhammad' },
    ],
  },
  {
    title: 'Huroof-e-Madd & Standing Vowels (ٰ  ٖ  ٗ)',
    urdu: 'حروفِ مدہ اور کھڑی حرکات',
    descEn: 'Stretch naturally for 2 counts (Alif after Fatha, Ya after Kasra, Waw after Damma). Long Madd (~) stretches 4–6 counts.',
    descUr: 'کھڑی زبر، کھڑی زیر، الٹی پیش اور حروفِ مدہ کو 2 حرکتوں (تقریباً ایک الف) کے برابر کھینچ کر پڑھتے ہیں۔',
    examples: [
      { arabic: 'مَا', translit: 'maa (2 counts)', note: 'Alif Madd' },
      { arabic: 'فِي', translit: 'fee (2 counts)', note: 'Ya Madd' },
      { arabic: 'نُو', translit: 'noo (2 counts)', note: 'Waw Madd' },
      { arabic: 'مَٰلِكِ', translit: 'maaliki', note: 'Standing Fatha' },
      { arabic: 'وَلَا ٱلضَّآلِّينَ', translit: 'wa lad-daaaalleen', note: '6-count Madd' },
    ],
  },
];

export const TAJWEED_RULES: { title: string; urdu: string; descEn: string; descUr: string; example: SoundExample }[] = [
  { title: 'Izhar (Clear Pronunciation)', urdu: 'اظہار', descEn: 'When Noon Sakinah (نْ) or Tanween is followed by throat letters (ء ه ع ح غ خ), read the "n" clearly with zero nasal hold.', descUr: 'نون ساکن یا تنوین کے بعد حروفِ حلقی (ء ہ ع ح غ خ) آئیں تو غنہ کے بغیر صاف پڑھیں۔', example: { arabic: 'مِنْ خَوْفٍ', translit: 'min khawfin', note: 'Surah Quraysh 106:4' } },
  { title: 'Idgham (Merging)', urdu: 'ادغام', descEn: 'When Noon Sakinah/Tanween precedes ي ر م ل و ن (Yarmaloon), merge it smoothly into the next letter (with Ghunnah for ي ن م و, without for ل ر).', descUr: 'نون ساکن یا تنوین کے بعد ی ر م ل و ن آئیں تو ملا کر پڑھیں (ی ن م و میں غنہ کے ساتھ، ل ر میں بغیر غنہ)۔', example: { arabic: 'مِنْ رَّبِّهِمْ', translit: 'mir-rabbihim', note: 'No Ghunnah before Ra' } },
  { title: 'Iqlab (Conversion to Meem)', urdu: 'اقلاب', descEn: 'When Noon Sakinah/Tanween is followed by Ba (ب), turn the "n" into a soft hidden Meem with 2-count Ghunnah.', descUr: 'نون ساکن یا تنوین کے بعد حرف "ب" آئے تو نون کو ہلکے میم سے بدل کر غنہ کے ساتھ پڑھیں۔', example: { arabic: 'مِنْ بَعْدِ', translit: 'mim-ba\'di', note: 'Turn N to soft M' } },
  { title: 'Ikhfa (Soft Concealment)', urdu: 'اخفاء', descEn: 'For the remaining 15 letters, soften the "n" sound in the nasal passage for 2 counts as the tongue prepares for the next letter.', descUr: 'باقی 15 حروف کے آنے پر ناک میں ہلکی آواز (غنہ) چھپا کر 2 حرکت پڑھیں۔', example: { arabic: 'مِنْ شَرِّ', translit: 'min sharri', note: 'Surah Al-Falaq 113:2' } },
  { title: 'Qalqalah (Echoing Bounce)', urdu: 'قلقلہ', descEn: 'When any of ق ط ب ج د (Qutb Jad) carries a Sukoon, bounce the letter lightly with a gentle echo.', descUr: 'ق ط ب ج د (قطب جد) پر جزم ہو تو آواز کو ہلکا سا لوٹا کر (جھٹکے سے) پڑھیں۔', example: { arabic: 'أَحَدٌ', translit: 'Ahad (bounce d)', note: 'Surah Al-Ikhlas 112:1' } },
  { title: 'Ghunnah (Nasal Hold)', urdu: 'غنہ', descEn: 'Whenever Noon (نّ) or Meem (مّ) has a Shaddah, gently hold the nasal humming sound for 2 full counts.', descUr: 'نون مشدد اور میم مشدد پر ناک میں آواز روک کر 2 حرکتوں کے برابر پڑھیں۔', example: { arabic: 'إِنَّا أَعْطَيْنَاكَ', translit: 'innaa a\'taynaaka', note: 'Surah Al-Kawthar 108:1' } },
];

export const WAQF_MARKS: { symbol: string; name: string; meaningEn: string; meaningUr: string }[] = [
  { symbol: 'مـ', name: 'Waqf Lazim', meaningEn: 'Compulsory stop — continuing changes meaning.', meaningUr: 'لازمی وقف — یہاں ضرور رکیں ورنہ معنی بدل جاتا ہے۔' },
  { symbol: 'ط', name: 'Waqf Mutlaq', meaningEn: 'Better to pause here — sentence is complete.', meaningUr: 'یہاں رکنا بہتر ہے، بات مکمل ہو جاتی ہے۔' },
  { symbol: 'ج', name: 'Waqf Jaiz', meaningEn: 'Optional pause — stopping or continuing is fine.', meaningUr: 'رکنا یا نہ رکنا دونوں جائز ہیں۔' },
  { symbol: 'ۖ', name: 'Al-Wasl Awla', meaningEn: 'Better to continue, though stopping is allowed.', meaningUr: 'ملا کر پڑھنا بہتر ہے، رکنا بھی جائز ہے۔' },
  { symbol: 'ۗ', name: 'Al-Waqf Awla', meaningEn: 'Better to stop, though continuing is allowed.', meaningUr: 'یہاں رکنا بہتر ہے، ملا کر پڑھنا بھی جائز ہے۔' },
  { symbol: 'لا', name: 'La Taqf', meaningEn: 'Do not stop — carry smoothly into the next phrase.', meaningUr: 'یہاں نہ رکیں — آگے ملا کر پڑھیں۔' },
];
