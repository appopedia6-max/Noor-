import type { Reciter, SurahMeta } from '../types';

export const RECITERS: Reciter[] = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', style: 'Murattal', cdnFolder: 'ar.alafasy' },
  { id: 'ar.abdulbasitmurattal', name: 'Abdul Basit Abdus Samad', style: 'Murattal', cdnFolder: 'ar.abdulbasitmurattal' },
  { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary', style: 'Murattal', cdnFolder: 'ar.husary' },
  { id: 'ar.shaatree', name: 'Abu Bakr Al-Shatri', style: 'Murattal', cdnFolder: 'ar.shaatree' },
];

type RawSurah = [number, string, string, string, string, 'Meccan' | 'Medinan', number, number];

// [number, arabicName, englishName, englishTranslation, urduName, revelationType, numberOfAyahs, startingJuz]
const RAW_SURAHS: RawSurah[] = [
  [1, 'الفاتحة', 'Al-Fatihah', 'The Opening', 'الفاتحہ', 'Meccan', 7, 1],
  [2, 'البقرة', 'Al-Baqarah', 'The Cow', 'البقرہ', 'Medinan', 286, 1],
  [3, 'آل عمران', 'Ali Imran', 'Family of Imran', 'آل عمران', 'Medinan', 200, 3],
  [4, 'النساء', 'An-Nisa', 'The Women', 'النساء', 'Medinan', 176, 4],
  [5, 'المائدة', 'Al-Maidah', 'The Table Spread', 'المائدہ', 'Medinan', 120, 6],
  [6, 'الأنعام', 'Al-Anam', 'The Cattle', 'الانعام', 'Meccan', 165, 7],
  [7, 'الأعراف', 'Al-Araf', 'The Heights', 'الاعراف', 'Meccan', 206, 8],
  [8, 'الأنفال', 'Al-Anfal', 'The Spoils of War', 'الانفال', 'Medinan', 75, 9],
  [9, 'التوبة', 'At-Tawbah', 'The Repentance', 'التوبہ', 'Medinan', 129, 10],
  [10, 'يونس', 'Yunus', 'Jonah', 'یونس', 'Meccan', 109, 11],
  [11, 'هود', 'Hud', 'Hud', 'ہود', 'Meccan', 123, 11],
  [12, 'يوسف', 'Yusuf', 'Joseph', 'یوسف', 'Meccan', 111, 12],
  [13, 'الرعد', 'Ar-Rad', 'The Thunder', 'الرعد', 'Medinan', 43, 13],
  [14, 'إبراهيم', 'Ibrahim', 'Abraham', 'ابراہیم', 'Meccan', 52, 13],
  [15, 'الحجر', 'Al-Hijr', 'The Rocky Tract', 'الحجر', 'Meccan', 99, 14],
  [16, 'النحل', 'An-Nahl', 'The Bee', 'النحل', 'Meccan', 128, 14],
  [17, 'الإسراء', 'Al-Isra', 'The Night Journey', 'الاسراء', 'Meccan', 111, 15],
  [18, 'الكهف', 'Al-Kahf', 'The Cave', 'الکہف', 'Meccan', 110, 15],
  [19, 'مريم', 'Maryam', 'Mary', 'مریم', 'Meccan', 98, 16],
  [20, 'طه', 'Taha', 'Ta-Ha', 'طٰہٰ', 'Meccan', 135, 16],
  [21, 'الأنبياء', 'Al-Anbiya', 'The Prophets', 'الانبیاء', 'Meccan', 112, 17],
  [22, 'الحج', 'Al-Hajj', 'The Pilgrimage', 'الحج', 'Medinan', 78, 17],
  [23, 'المؤمنون', 'Al-Muminun', 'The Believers', 'المؤمنون', 'Meccan', 118, 18],
  [24, 'النور', 'An-Nur', 'The Light', 'النور', 'Medinan', 64, 18],
  [25, 'الفرقان', 'Al-Furqan', 'The Criterion', 'الفرقان', 'Meccan', 77, 18],
  [26, 'الشعراء', 'Ash-Shuara', 'The Poets', 'الشعراء', 'Meccan', 227, 19],
  [27, 'النمل', 'An-Naml', 'The Ant', 'النمل', 'Meccan', 93, 19],
  [28, 'القصص', 'Al-Qasas', 'The Stories', 'القصص', 'Meccan', 88, 20],
  [29, 'العنكبوت', 'Al-Ankabut', 'The Spider', 'العنکبوت', 'Meccan', 69, 20],
  [30, 'الروم', 'Ar-Rum', 'The Romans', 'الروم', 'Meccan', 60, 21],
  [31, 'لقمان', 'Luqman', 'Luqman', 'لقمان', 'Meccan', 34, 21],
  [32, 'السجدة', 'As-Sajdah', 'The Prostration', 'السجدہ', 'Meccan', 30, 21],
  [33, 'الأحزاب', 'Al-Ahzab', 'The Combined Forces', 'الاحزاب', 'Medinan', 73, 21],
  [34, 'سبأ', 'Saba', 'Sheba', 'سبا', 'Meccan', 54, 22],
  [35, 'فاطر', 'Fatir', 'Originator', 'فاطر', 'Meccan', 45, 22],
  [36, 'يس', 'Ya-Sin', 'Ya-Sin', 'یٰسٓ', 'Meccan', 83, 22],
  [37, 'الصافات', 'As-Saffat', 'Those Who Set the Ranks', 'الصافات', 'Meccan', 182, 23],
  [38, 'ص', 'Sad', 'The Letter Sad', 'صٓ', 'Meccan', 88, 23],
  [39, 'الزمر', 'Az-Zumar', 'The Troops', 'الزمر', 'Meccan', 75, 23],
  [40, 'غافر', 'Ghafir', 'The Forgiver', 'غافر', 'Meccan', 85, 24],
  [41, 'فصلت', 'Fussilat', 'Explained in Detail', 'فصلت', 'Meccan', 54, 24],
  [42, 'الشورى', 'Ash-Shuraa', 'The Consultation', 'الشوریٰ', 'Meccan', 53, 25],
  [43, 'الزخرف', 'Az-Zukhruf', 'The Ornaments of Gold', 'الزخرف', 'Meccan', 89, 25],
  [44, 'الدخان', 'Ad-Dukhan', 'The Smoke', 'الدخان', 'Meccan', 59, 25],
  [45, 'الجاثية', 'Al-Jathiyah', 'The Crouching', 'الجاثیہ', 'Meccan', 37, 25],
  [46, 'الأحقاف', 'Al-Ahqaf', 'The Wind-Curved Sandhills', 'الاحقاف', 'Meccan', 35, 26],
  [47, 'محمد', 'Muhammad', 'Muhammad', 'محمد', 'Medinan', 38, 26],
  [48, 'الفتح', 'Al-Fath', 'The Victory', 'الفتح', 'Medinan', 29, 26],
  [49, 'الحجرات', 'Al-Hujurat', 'The Rooms', 'الحجرات', 'Medinan', 18, 26],
  [50, 'ق', 'Qaf', 'The Letter Qaf', 'قٓ', 'Meccan', 45, 26],
  [51, 'الذاريات', 'Adh-Dhariyat', 'The Winnowing Winds', 'الذاریات', 'Meccan', 60, 26],
  [52, 'الطور', 'At-Tur', 'The Mount', 'الطور', 'Meccan', 49, 27],
  [53, 'النجم', 'An-Najm', 'The Star', 'النجم', 'Meccan', 62, 27],
  [54, 'القمر', 'Al-Qamar', 'The Moon', 'القمر', 'Meccan', 55, 27],
  [55, 'الرحمن', 'Ar-Rahman', 'The Most Merciful', 'الرحمٰن', 'Medinan', 78, 27],
  [56, 'الواقعة', 'Al-Waqiah', 'The Inevitable', 'الواقعہ', 'Meccan', 96, 27],
  [57, 'الحديد', 'Al-Hadid', 'The Iron', 'الحدید', 'Medinan', 29, 27],
  [58, 'المجادلة', 'Al-Mujadila', 'The Pleading Woman', 'المجادلہ', 'Medinan', 22, 28],
  [59, 'الحشر', 'Al-Hashr', 'The Exile', 'الحشر', 'Medinan', 24, 28],
  [60, 'الممتحنة', 'Al-Mumtahanah', 'She That Is to Be Examined', 'الممتحنہ', 'Medinan', 13, 28],
  [61, 'الصف', 'As-Saf', 'The Ranks', 'الصف', 'Medinan', 14, 28],
  [62, 'الجمعة', 'Al-Jumuah', 'The Congregation', 'الجمعہ', 'Medinan', 11, 28],
  [63, 'المنافقون', 'Al-Munafiqun', 'The Hypocrites', 'المنافقون', 'Medinan', 11, 28],
  [64, 'التغابن', 'At-Taghabun', 'The Mutual Disillusion', 'التغابن', 'Medinan', 18, 28],
  [65, 'الطلاق', 'At-Talaq', 'The Divorce', 'الطلاق', 'Medinan', 12, 28],
  [66, 'التحريم', 'At-Tahrim', 'The Prohibition', 'التحریم', 'Medinan', 12, 28],
  [67, 'الملك', 'Al-Mulk', 'The Sovereignty', 'الملک', 'Meccan', 30, 29],
  [68, 'القلم', 'Al-Qalam', 'The Pen', 'القلم', 'Meccan', 52, 29],
  [69, 'الحاقة', 'Al-Haqqah', 'The Reality', 'الحاقہ', 'Meccan', 52, 29],
  [70, 'المعارج', 'Al-Maarij', 'The Ascending Stairways', 'المعارج', 'Meccan', 44, 29],
  [71, 'نوح', 'Nuh', 'Noah', 'نوح', 'Meccan', 28, 29],
  [72, 'الجن', 'Al-Jinn', 'The Jinn', 'الجن', 'Meccan', 28, 29],
  [73, 'المزمل', 'Al-Muzzammil', 'The Enshrouded One', 'المزمل', 'Meccan', 20, 29],
  [74, 'المدثر', 'Al-Muddaththir', 'The Cloaked One', 'المدثر', 'Meccan', 56, 29],
  [75, 'القيامة', 'Al-Qiyamah', 'The Resurrection', 'القیامہ', 'Meccan', 40, 29],
  [76, 'الإنسان', 'Al-Insan', 'The Man', 'الانسان', 'Medinan', 31, 29],
  [77, 'المرسلات', 'Al-Mursalat', 'The Emissaries', 'المرسلات', 'Meccan', 50, 29],
  [78, 'النبأ', 'An-Naba', 'The Tidings', 'النباء', 'Meccan', 40, 30],
  [79, 'النازعات', 'An-Naziat', 'Those Who Drag Forth', 'النازعات', 'Meccan', 46, 30],
  [80, 'عبس', 'Abasa', 'He Frowned', 'عبس', 'Meccan', 42, 30],
  [81, 'التكوير', 'At-Takwir', 'The Overthrowing', 'التکویر', 'Meccan', 29, 30],
  [82, 'الانفطار', 'Al-Infitar', 'The Cleaving', 'الانفطار', 'Meccan', 19, 30],
  [83, 'المطففين', 'Al-Mutaffifin', 'The Defrauding', 'المطففین', 'Meccan', 36, 30],
  [84, 'الانشقاق', 'Al-Inshiqaq', 'The Sundering', 'الانشقاق', 'Meccan', 25, 30],
  [85, 'البروج', 'Al-Buruj', 'The Mansions of the Stars', 'البروج', 'Meccan', 22, 30],
  [86, 'الطارق', 'At-Tariq', 'The Nightcommer', 'الطارق', 'Meccan', 17, 30],
  [87, 'الأعلى', 'Al-Ala', 'The Most High', 'الاعلیٰ', 'Meccan', 19, 30],
  [88, 'الغاشية', 'Al-Ghashiyah', 'The Overwhelming', 'الغاشیہ', 'Meccan', 26, 30],
  [89, 'الفجر', 'Al-Fajr', 'The Dawn', 'الفجر', 'Meccan', 30, 30],
  [90, 'البلد', 'Al-Balad', 'The City', 'البلد', 'Meccan', 20, 30],
  [91, 'الشمس', 'Ash-Shams', 'The Sun', 'الشمس', 'Meccan', 15, 30],
  [92, 'الليل', 'Al-Layl', 'The Night', 'اللیل', 'Meccan', 21, 30],
  [93, 'الضحى', 'Ad-Duhaa', 'The Morning Hours', 'الضحیٰ', 'Meccan', 11, 30],
  [94, 'الشرح', 'Ash-Sharh', 'The Relief', 'الم نشرح', 'Meccan', 8, 30],
  [95, 'التين', 'At-Tin', 'The Fig', 'التین', 'Meccan', 8, 30],
  [96, 'العلق', 'Al-Alaq', 'The Clot', 'العلق', 'Meccan', 19, 30],
  [97, 'القدر', 'Al-Qadr', 'The Power', 'القدر', 'Meccan', 5, 30],
  [98, 'البينة', 'Al-Bayyinah', 'The Clear Proof', 'البینہ', 'Medinan', 8, 30],
  [99, 'الزلزلة', 'Az-Zalzalah', 'The Earthquake', 'الزلزال', 'Medinan', 8, 30],
  [100, 'العاديات', 'Al-Adiyat', 'The Coursers', 'العادیات', 'Meccan', 11, 30],
  [101, 'القارعة', 'Al-Qariah', 'The Calamity', 'القارعہ', 'Meccan', 11, 30],
  [102, 'التكاثر', 'At-Takathur', 'The Rivalry in World Increase', 'التکاثر', 'Meccan', 8, 30],
  [103, 'العصر', 'Al-Asr', 'The Declining Day', 'العصر', 'Meccan', 3, 30],
  [104, 'الهمزة', 'Al-Humazah', 'The Traducer', 'الہمزہ', 'Meccan', 9, 30],
  [105, 'الفيل', 'Al-Fil', 'The Elephant', 'الفیل', 'Meccan', 5, 30],
  [106, 'قريش', 'Quraysh', 'Quraysh', 'قریش', 'Meccan', 4, 30],
  [107, 'الماعون', 'Al-Maun', 'The Small Kindnesses', 'الماعون', 'Meccan', 7, 30],
  [108, 'الكوثر', 'Al-Kawthar', 'The Abundance', 'الکوثر', 'Meccan', 3, 30],
  [109, 'الكافرون', 'Al-Kafirun', 'The Disbelievers', 'الکافرون', 'Meccan', 6, 30],
  [110, 'النصر', 'An-Nasr', 'The Divine Support', 'النصر', 'Medinan', 3, 30],
  [111, 'المسد', 'Al-Masad', 'The Palm Fiber', 'اللھب', 'Meccan', 5, 30],
  [112, 'الإخلاص', 'Al-Ikhlas', 'The Sincerity', 'الاخلاص', 'Meccan', 4, 30],
  [113, 'الفلق', 'Al-Falaq', 'The Daybreak', 'الفلق', 'Meccan', 5, 30],
  [114, 'الناس', 'An-Nas', 'Mankind', 'الناس', 'Meccan', 6, 30],
];

let cumulative = 1;
export const SURAHS: SurahMeta[] = RAW_SURAHS.map(
  ([number, name, englishName, englishNameTranslation, urduName, revelationType, numberOfAyahs, juz]) => {
    const firstGlobalAyah = cumulative;
    cumulative += numberOfAyahs;
    return {
      number,
      name,
      englishName,
      englishNameTranslation,
      urduName,
      revelationType,
      numberOfAyahs,
      firstGlobalAyah,
      juz,
    };
  }
);

export function getSurahMeta(number: number): SurahMeta | undefined {
  return SURAHS.find((s) => s.number === number);
}

export function getGlobalAyahNumber(surahNumber: number, ayahInSurah: number): number {
  const meta = getSurahMeta(surahNumber);
  if (!meta) return 1;
  return meta.firstGlobalAyah + Math.max(0, Math.min(ayahInSurah - 1, meta.numberOfAyahs - 1));
}

export function getAudioUrl(reciterId: string, globalAyahNumber: number): string {
  return `https://cdn.islamic.network/quran/audio/128/${reciterId}/${globalAyahNumber}.mp3`;
}

export function getUrduAudioUrl(globalAyahNumber: number): string {
  return `https://cdn.islamic.network/quran/audio/64/ur.khan/${globalAyahNumber}.mp3`;
}

const FULL_SURAH_SERVERS: Record<string, string> = {
  'ar.alafasy': 'https://server8.mp3quran.net/afs',
  'ar.abdulbasitmurattal': 'https://server7.mp3quran.net/basit',
  'ar.husary': 'https://server13.mp3quran.net/husr',
  'ar.shaatree': 'https://server11.mp3quran.net/shatri',
};

export function getFullSurahAudioUrl(reciterId: string, surahNumber: number): string {
  const base = FULL_SURAH_SERVERS[reciterId] || FULL_SURAH_SERVERS['ar.alafasy'];
  const padded = String(Math.max(1, Math.min(114, surahNumber))).padStart(3, '0');
  return `${base}/${padded}.mp3`;
}

export const POPULAR_SURAH_IDS = [1, 2, 18, 36, 55, 56, 67, 93, 94, 103, 108, 112, 113, 114];
