import sanctuaryDawnImg from '../assets/images/daily_sanctuary_dawn_1798861005313.jpg';
import celestialDomeImg from '../assets/images/daily_celestial_dome_1798861005102.jpg';
import desertDuskImg from '../assets/images/studio_bg_desert_dusk_1798718038112.jpg';
import emeraldTileImg from '../assets/images/studio_bg_emerald_tile_1798718038019.jpg';
import goldLanternsImg from '../assets/images/studio_bg_gold_lanterns_1798718038234.jpg';
import marbleArchImg from '../assets/images/studio_bg_marble_arch_1798718036495.jpg';
import midnightDomeImg from '../assets/images/studio_bg_midnight_dome_1798718036977.jpg';
import leftArchImg from '../assets/images/noor_left_arch_1798712756333.jpg';
import rightQuranImg from '../assets/images/noor_right_quran_1798712756826.jpg';

export type SocialPlatformId =
  | 'instagram-post'
  | 'instagram-portrait'
  | 'instagram-story'
  | 'facebook-post'
  | 'facebook-cover'
  | 'facebook-story'
  | 'youtube-thumbnail'
  | 'youtube-banner'
  | 'youtube-shorts'
  | 'whatsapp-status'
  | 'x-post'
  | 'tiktok-cover';

export interface SocialPreset {
  id: SocialPlatformId;
  label: string;
  platform: 'Instagram' | 'Facebook' | 'YouTube' | 'WhatsApp' | 'X / Twitter' | 'TikTok';
  width: number;
  height: number;
  ratioLabel: string;
}

export const SOCIAL_PRESETS: SocialPreset[] = [
  { id: 'youtube-thumbnail', label: 'YouTube Thumbnail', platform: 'YouTube', width: 1280, height: 720, ratioLabel: '16:9' },
  { id: 'youtube-banner', label: 'YouTube Channel Art', platform: 'YouTube', width: 1600, height: 900, ratioLabel: '16:9 HD' },
  { id: 'youtube-shorts', label: 'YouTube Shorts', platform: 'YouTube', width: 1080, height: 1920, ratioLabel: '9:16' },
  { id: 'facebook-post', label: 'Facebook Post', platform: 'Facebook', width: 1200, height: 630, ratioLabel: '1.9:1' },
  { id: 'facebook-cover', label: 'Facebook Cover', platform: 'Facebook', width: 1640, height: 624, ratioLabel: '2.6:1' },
  { id: 'facebook-story', label: 'Facebook Story', platform: 'Facebook', width: 1080, height: 1920, ratioLabel: '9:16' },
  { id: 'instagram-post', label: 'Instagram Post', platform: 'Instagram', width: 1080, height: 1080, ratioLabel: '1:1' },
  { id: 'instagram-portrait', label: 'Instagram Portrait', platform: 'Instagram', width: 1080, height: 1350, ratioLabel: '4:5' },
  { id: 'instagram-story', label: 'Instagram Story / Reel', platform: 'Instagram', width: 1080, height: 1920, ratioLabel: '9:16' },
  { id: 'whatsapp-status', label: 'WhatsApp Status', platform: 'WhatsApp', width: 1080, height: 1920, ratioLabel: '9:16' },
  { id: 'x-post', label: 'X / Twitter Post', platform: 'X / Twitter', width: 1600, height: 900, ratioLabel: '16:9' },
  { id: 'tiktok-cover', label: 'TikTok Cover', platform: 'TikTok', width: 1080, height: 1920, ratioLabel: '9:16' },
];

export interface StudioBackground {
  id: string;
  label: string;
  kind: 'photo' | 'gradient';
  imageSrc?: string;
  gradient?: [string, string, string];
  angle?: number;
  recommendedText: 'gold' | 'ivory' | 'dark';
}

export const STUDIO_BACKGROUNDS: StudioBackground[] = [
  {
    id: 'celestial-dome',
    label: 'Celestial Twilight Dome',
    kind: 'photo',
    imageSrc: celestialDomeImg,
    recommendedText: 'gold',
  },
  {
    id: 'sanctuary-dawn',
    label: 'Golden Marble Sanctuary Dawn',
    kind: 'photo',
    imageSrc: sanctuaryDawnImg,
    recommendedText: 'ivory',
  },
  {
    id: 'midnight-dome',
    label: 'Midnight Dome Sky',
    kind: 'photo',
    imageSrc: midnightDomeImg,
    recommendedText: 'gold',
  },
  {
    id: 'gold-lanterns',
    label: 'Brass Lanterns & Bokeh',
    kind: 'photo',
    imageSrc: goldLanternsImg,
    recommendedText: 'gold',
  },
  {
    id: 'emerald-tile',
    label: '3D Emerald & Gold Tile',
    kind: 'photo',
    imageSrc: emeraldTileImg,
    recommendedText: 'ivory',
  },
  {
    id: 'marble-arch',
    label: 'Sunlit Marble Arches',
    kind: 'photo',
    imageSrc: marbleArchImg,
    recommendedText: 'dark',
  },
  {
    id: 'desert-dusk',
    label: 'Desert Crescent Dusk',
    kind: 'photo',
    imageSrc: desertDuskImg,
    recommendedText: 'ivory',
  },
  {
    id: 'courtyard-arch',
    label: 'Limestone Courtyard',
    kind: 'photo',
    imageSrc: leftArchImg,
    recommendedText: 'dark',
  },
  {
    id: 'quran-sanctuary',
    label: 'Antique Lamp & Book',
    kind: 'photo',
    imageSrc: rightQuranImg,
    recommendedText: 'dark',
  },
  {
    id: 'grad-pine-gold',
    label: 'Royal Pine Emerald',
    kind: 'gradient',
    gradient: ['#07120E', '#113026', '#1D4D40'],
    angle: 135,
    recommendedText: 'gold',
  },
  {
    id: 'grad-obsidian',
    label: 'Obsidian Night Gold',
    kind: 'gradient',
    gradient: ['#080A09', '#141A18', '#1F2A25'],
    angle: 160,
    recommendedText: 'gold',
  },
  {
    id: 'grad-sapphire',
    label: 'Deep Sapphire Starlight',
    kind: 'gradient',
    gradient: ['#070E1A', '#0F223D', '#1A3A5C'],
    angle: 145,
    recommendedText: 'ivory',
  },
  {
    id: 'grad-maroon',
    label: 'Ottoman Velvet Plum',
    kind: 'gradient',
    gradient: ['#1B0B11', '#381523', '#522234'],
    angle: 135,
    recommendedText: 'gold',
  },
  {
    id: 'grad-alabaster',
    label: 'Ivory Sage Parchment',
    kind: 'gradient',
    gradient: ['#F6F7F4', '#EAEFE9', '#DCE5DF'],
    angle: 150,
    recommendedText: 'dark',
  },
  {
    id: 'grad-amber',
    label: 'Desert Amber Dusk',
    kind: 'gradient',
    gradient: ['#1D120B', '#4A2B16', '#8A5A2B'],
    angle: 140,
    recommendedText: 'ivory',
  },
  {
    id: 'grad-teal-mist',
    label: 'Andalusian Teal',
    kind: 'gradient',
    gradient: ['#0A2322', '#174E4A', '#26736A'],
    angle: 125,
    recommendedText: 'ivory',
  },
  {
    id: 'grad-sand-pearl',
    label: 'Warm Travertine Pearl',
    kind: 'gradient',
    gradient: ['#F4EFE6', '#E5DBCA', '#CFC2AA'],
    angle: 135,
    recommendedText: 'dark',
  },
];

export interface IslamicQuotePreset {
  id: string;
  label: string;
  category: 'Quran' | 'Zikr' | 'Durood' | 'Greeting' | 'Dua';
  arabic: string;
  urdu: string;
  english: string;
  reference: string;
}

export const ISLAMIC_QUOTE_PRESETS: IslamicQuotePreset[] = [
  {
    id: 'bismillah',
    label: 'Bismillah ir-Rahman ir-Rahim',
    category: 'Quran',
    arabic: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
    urdu: 'اللہ کے نام سے شروع جو بڑا مہربان نہایت رحم والا ہے',
    english: 'In the name of Allah, the Most Gracious, the Most Merciful.',
    reference: 'Al-Quran · 1:1',
  },
  {
    id: 'inshirah',
    label: 'With Hardship Comes Ease (94:5-6)',
    category: 'Quran',
    arabic: 'فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
    urdu: 'بیشک ہر مشکل کے ساتھ آسانی ہے',
    english: 'Indeed, with hardship comes ease.',
    reference: 'Surah Ash-Sharh · 94:5',
  },
  {
    id: 'ayat-kursi',
    label: 'Ayat al-Kursi Opening (2:255)',
    category: 'Quran',
    arabic: 'ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ',
    urdu: 'اللہ کے سوا کوئی معبود نہیں، وہ زندہ اور سب کا تھامنے والا ہے',
    english: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer.',
    reference: 'Surah Al-Baqarah · 2:255',
  },
  {
    id: 'ar-rahman',
    label: 'Favors of Your Lord (55:13)',
    category: 'Quran',
    arabic: 'فَبِأَىِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ',
    urdu: 'تو تم اپنے رب کی کون کون سی نعمتوں کو جھٹلاؤ گے؟',
    english: 'So which of the favors of your Lord would you deny?',
    reference: 'Surah Ar-Rahman · 55:13',
  },
  {
    id: 'tawakkul',
    label: 'Allah Is Sufficient (65:3)',
    category: 'Quran',
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى ٱللَّٰهِ فَهُوَ حَسْبُهُۥ',
    urdu: 'اور جو اللہ پر بھروسہ کرے تو اللہ اسے کافی ہے',
    english: 'And whoever relies upon Allah — then He is sufficient for him.',
    reference: 'Surah At-Talaq · 65:3',
  },
  {
    id: 'allah-noor',
    label: 'Allah Is the Light (24:35)',
    category: 'Quran',
    arabic: 'ٱللَّٰهُ نُورُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ',
    urdu: 'اللہ آسمانوں اور زمین کا نور ہے',
    english: 'Allah is the Light of the heavens and the earth.',
    reference: 'Surah An-Nur · 24:35',
  },
  {
    id: 'remember-me',
    label: 'Remember Me (2:152)',
    category: 'Quran',
    arabic: 'فَٱذْكُرُونِى أَذْكُرْكُمْ',
    urdu: 'تم مجھے یاد کرو، میں تمہیں یاد کروں گا',
    english: 'So remember Me; I will remember you.',
    reference: 'Surah Al-Baqarah · 2:152',
  },
  {
    id: 'subhanallah',
    label: 'SubhanAllah wa Bihamdihi',
    category: 'Zikr',
    arabic: 'سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ',
    urdu: 'اللہ پاک ہے اور اسی کے لیے تمام تعریفیں ہیں',
    english: 'Glory be to Allah and all praise is due to Him.',
    reference: 'Sahih al-Bukhari · 6405',
  },
  {
    id: 'alhamdulillah',
    label: 'Alhamdulillah',
    category: 'Zikr',
    arabic: 'ٱلْحَمْدُ لِلَّٰهِ رَبِّ ٱلْعَالَمِينَ',
    urdu: 'تمام تعریفیں اللہ رب العالمین کے لیے ہیں',
    english: 'All praise is due to Allah, Lord of the worlds.',
    reference: 'Al-Fatihah · 1:2',
  },
  {
    id: 'hasbunallah',
    label: 'Hasbunallahu wa Ni\'mal Wakeel',
    category: 'Zikr',
    arabic: 'حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ',
    urdu: 'ہمارے لیے اللہ ہی کافی ہے اور وہ بہترین کارساز ہے',
    english: 'Sufficient for us is Allah, and He is the best Disposer of affairs.',
    reference: 'Surah Ali Imran · 3:173',
  },
  {
    id: 'la-ilaha',
    label: 'Kalma Tayyabah',
    category: 'Zikr',
    arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَّسُولُ ٱللَّٰهِ',
    urdu: 'اللہ کے سوا کوئی معبود نہیں، حضرت محمد ﷺ اللہ کے رسول ہیں',
    english: 'There is no deity worthy of worship except Allah; Muhammad ﷺ is His Messenger.',
    reference: 'First Kalma · Tayyabah',
  },
  {
    id: 'durood',
    label: 'Concise Durood Shareef',
    category: 'Durood',
    arabic: 'ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ',
    urdu: 'اے اللہ! درود نازل فرما حضرت محمد ﷺ اور ان کی آل پر',
    english: 'O Allah, send peace and blessings upon Muhammad ﷺ and his family.',
    reference: 'Salawat upon the Prophet ﷺ',
  },
  {
    id: 'rabbi-zidni',
    label: 'Dua for Knowledge (20:114)',
    category: 'Dua',
    arabic: 'رَبِّ زِدْنِى عِلْمًا',
    urdu: 'اے میرے رب! میرے علم میں اضافہ فرما',
    english: 'My Lord, increase me in knowledge.',
    reference: 'Surah Ta-Ha · 20:114',
  },
  {
    id: 'rabbi-yassir',
    label: 'Dua for Ease',
    category: 'Dua',
    arabic: 'رَبِّ يَسِّرْ وَلَا تُعَسِّرْ وَتَمِّمْ بِٱلْخَيْرِ',
    urdu: 'اے میرے رب! آسانی فرما، مشکل نہ فرما اور خیر کے ساتھ مکمل فرما',
    english: 'My Lord, make it easy and do not make it difficult, and complete it with goodness.',
    reference: 'Masnoon Dua',
  },
  {
    id: 'jumuah',
    label: 'Jumu\'ah Mubarak',
    category: 'Greeting',
    arabic: 'جُمُعَة مُبَارَكَة',
    urdu: 'جمعہ مبارک — درود و دعا کا بابرکت دن',
    english: 'May this blessed Friday bring peace, light, and forgiveness to your home.',
    reference: 'Blessed Friday · Noor',
  },
  {
    id: 'ramadan',
    label: 'Ramadan Kareem',
    category: 'Greeting',
    arabic: 'رَمَضَان كَرِيم',
    urdu: 'رمضان کریم — رحمت، مغفرت اور برکتوں کا مہینہ',
    english: 'Wishing you a peaceful and spiritually uplifting Ramadan.',
    reference: 'Ramadan Greeting · Noor',
  },
  {
    id: 'eid-fitr',
    label: 'Eid Mubarak',
    category: 'Greeting',
    arabic: 'عِيد مُبَارَك',
    urdu: 'عید مبارک — تقبل الله منا ومنكم',
    english: 'May Allah accept our good deeds and fill your life with joy and barakah.',
    reference: 'Eid Greeting · Noor',
  },
  {
    id: 'mashallah',
    label: 'MashAllah La Quwwata Illa Billah',
    category: 'Zikr',
    arabic: 'مَا شَاءَ ٱللَّٰهُ لَا قُوَّةَ إِلَّا بِٱللَّٰهِ',
    urdu: 'جو اللہ نے چاہا وہی ہوا، طاقت صرف اللہ کی طرف سے ہے',
    english: 'What Allah willed has occurred; there is no power except through Allah.',
    reference: 'Surah Al-Kahf · 18:39',
  },
];

export type StampId =
  | 'none'
  | 'allah-seal'
  | 'muhammad-seal'
  | 'bismillah-crest'
  | 'mashallah-stamp'
  | 'jumuah-stamp'
  | 'ramadan-stamp'
  | 'eid-stamp'
  | 'star-8'
  | 'rub-el-hizb'
  | 'crescent-star'
  | 'rosette'
  | 'arch-crest'
  | 'wax-seal';

export interface StampOption {
  id: StampId;
  label: string;
  arabicLabel?: string;
}

export const STAMP_OPTIONS: StampOption[] = [
  { id: 'none', label: 'None' },
  { id: 'allah-seal', label: 'Allah Seal (Chap)', arabicLabel: 'الله' },
  { id: 'muhammad-seal', label: 'Muhammad ﷺ Seal', arabicLabel: 'محمد ﷺ' },
  { id: 'bismillah-crest', label: 'Bismillah Crest', arabicLabel: '﷽' },
  { id: 'mashallah-stamp', label: 'MashAllah Badge', arabicLabel: 'ما شاء الله' },
  { id: 'jumuah-stamp', label: 'Jumu\'ah Mubarak Stamp', arabicLabel: 'جمعة مباركة' },
  { id: 'ramadan-stamp', label: 'Ramadan Kareem Stamp', arabicLabel: 'رمضان كريم' },
  { id: 'eid-stamp', label: 'Eid Mubarak Stamp', arabicLabel: 'عيد مبارك' },
  { id: 'star-8', label: '8-Point Islamic Star' },
  { id: 'rub-el-hizb', label: 'Rub el Hizb Emblem' },
  { id: 'crescent-star', label: 'Crescent & Star' },
  { id: 'rosette', label: 'Geometric Rosette' },
  { id: 'arch-crest', label: 'Mihrab Arch Crest' },
  { id: 'wax-seal', label: 'Royal Noor Wax Seal', arabicLabel: 'نور' },
];

export type TextMaterial =
  | 'solid'
  | 'gold-24k'
  | 'rose-gold'
  | 'silver-chrome'
  | 'emerald-jade'
  | 'pearl-ivory'
  | 'bronze-copper';

export type FrameStyle =
  | 'none'
  | 'single'
  | 'double'
  | 'arch'
  | 'corners'
  | 'dotted'
  | 'gallery-mat';

export type OverlayStyle = 'dark' | 'emerald' | 'gold-dusk' | 'vignette' | 'bottom-fade';
export type LightBeamStyle = 'none' | 'top' | 'left' | 'right' | 'halo';
export type PatternStyle = 'none' | 'star-lattice' | 'honeycomb' | 'diamond' | 'dots';
export type ParticleStyle = 'none' | 'gold-dust' | 'stars' | 'bokeh' | 'crescents';
export type GlassPanelStyle = 'none' | 'frosted' | 'dark-smoked' | 'ivory-linen';
export type StampPosition =
  | 'top-center'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'bottom-center'
  | 'behind-text';

export interface StudioConfig {
  // Format & Content (1-10)
  presetId: SocialPlatformId;
  quoteId: string;
  arabicText: string;
  urduText: string;
  englishText: string;
  referenceText: string;
  showArabic: boolean;
  showUrdu: boolean;
  showEnglish: boolean;
  showReference: boolean;
  strictPresetOnly: boolean;

  // Background & Mood (11-20)
  backgroundId: string;
  bgBlur: number;
  bgBrightness: number;
  bgContrast: number;
  bgSaturation: number;
  bgZoom: number;
  bgPanX: number;
  bgPanY: number;
  scrimOpacity: number;
  overlayStyle: OverlayStyle;
  overlayTint: string;
  bgFlipX: boolean;
  bgTemp: number; // -40 cool to +40 warm

  // Typography & Fonts (21-30)
  arabicFont: string;
  urduFont: string;
  englishFont: string;
  arabicSize: number;
  urduSize: number;
  englishSize: number;
  textAlign: 'center' | 'right' | 'left';
  lineSpacing: number;
  letterSpacing: number;
  textOffsetX: number;
  textOffsetY: number;

  // 3D Depth & Lighting (31-40)
  depth3D: number; // 0..24 extrusion layers
  angle3D: number; // 0..360 deg
  extrusionColor: string;
  tiltX: number; // -25..25
  tiltY: number; // -25..25
  textMaterial: TextMaterial;
  primaryColor: string;
  secondaryColor: string;
  strokeWidth: number;
  strokeColor: string;
  shadowBlur: number;
  glowIntensity: number;
  glowColor: string;
  lightBeam: LightBeamStyle;

  // Stamps (Chap) & Frames (41-50)
  stampId: StampId;
  stampPosition: StampPosition;
  stampSize: number;
  stampOpacity: number;
  stampColor: string;
  stampRotation: number;
  frameStyle: FrameStyle;
  frameThickness: number;
  frameInset: number;
  frameColor: string;
  frameOpacity: number;
  patternStyle: PatternStyle;
  patternOpacity: number;

  // Effects & Export (51-56)
  particleStyle: ParticleStyle;
  particleDensity: number;
  glassPanel: GlassPanelStyle;
  glassOpacity: number;
  glassRadius: number;
  showWatermark: boolean;
  exportFormat: 'png' | 'jpeg' | 'webp';
  exportScale: 1 | 2;
}

export const ARABIC_FONTS = [
  { label: 'Scheherazade New', value: '"Scheherazade New", "Amiri", serif' },
  { label: 'Amiri Classic', value: '"Amiri", "Scheherazade New", serif' },
  { label: 'Nastaliq Urdu', value: '"Noto Nastaliq Urdu", "Amiri", serif' },
  { label: 'Traditional Naskh', value: '"Traditional Arabic", "Amiri", serif' },
];

export const URDU_FONTS = [
  { label: 'Noto Nastaliq Urdu', value: '"Noto Nastaliq Urdu", "Amiri", serif' },
  { label: 'Amiri Naskh', value: '"Amiri", "Scheherazade New", serif' },
  { label: 'Scheherazade', value: '"Scheherazade New", "Amiri", serif' },
  { label: 'Cormorant Editorial', value: '"Cormorant Garamond", "Amiri", serif' },
];

export const ENGLISH_FONTS = [
  { label: 'Playfair Display', value: '"Playfair Display", Georgia, serif' },
  { label: 'Cormorant Garamond', value: '"Cormorant Garamond", Georgia, serif' },
  { label: 'DM Sans Modern', value: '"DM Sans", system-ui, sans-serif' },
  { label: 'Classic Georgia', value: 'Georgia, "Times New Roman", serif' },
];

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  presetId: 'youtube-thumbnail',
  quoteId: 'inshirah',
  arabicText: 'فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
  urduText: 'بیشک ہر مشکل کے ساتھ آسانی ہے',
  englishText: 'Indeed, with hardship comes ease.',
  referenceText: 'Surah Ash-Sharh · 94:5',
  showArabic: true,
  showUrdu: true,
  showEnglish: true,
  showReference: true,
  strictPresetOnly: false,

  backgroundId: 'gold-lanterns',
  bgBlur: 0,
  bgBrightness: 92,
  bgContrast: 108,
  bgSaturation: 110,
  bgZoom: 104,
  bgPanX: 0,
  bgPanY: 0,
  scrimOpacity: 36,
  overlayStyle: 'vignette',
  overlayTint: '#0A1F19',
  bgFlipX: false,
  bgTemp: 8,

  arabicFont: '"Scheherazade New", "Amiri", serif',
  urduFont: '"Noto Nastaliq Urdu", "Amiri", serif',
  englishFont: '"Cormorant Garamond", Georgia, serif',
  arabicSize: 104,
  urduSize: 42,
  englishSize: 32,
  textAlign: 'center',
  lineSpacing: 1.4,
  letterSpacing: 0.5,
  textOffsetX: 0,
  textOffsetY: -2,

  depth3D: 9,
  angle3D: 128,
  extrusionColor: '#3A280A',
  tiltX: 0,
  tiltY: 0,
  textMaterial: 'gold-24k',
  primaryColor: '#F3D999',
  secondaryColor: '#F2F5F2',
  strokeWidth: 0,
  strokeColor: '#1B1406',
  shadowBlur: 24,
  glowIntensity: 14,
  glowColor: '#D6AE5E',
  lightBeam: 'top',

  stampId: 'allah-seal',
  stampPosition: 'top-center',
  stampSize: 92,
  stampOpacity: 88,
  stampColor: '#E5C67E',
  stampRotation: 0,
  frameStyle: 'double',
  frameThickness: 3,
  frameInset: 38,
  frameColor: '#DEC07C',
  frameOpacity: 68,
  patternStyle: 'star-lattice',
  patternOpacity: 9,

  particleStyle: 'gold-dust',
  particleDensity: 34,
  glassPanel: 'dark-smoked',
  glassOpacity: 32,
  glassRadius: 24,
  showWatermark: true,
  exportFormat: 'png',
  exportScale: 1,
};
