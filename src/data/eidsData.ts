export interface EidOccasion {
  slug: string;
  nameEn: string;
  nameUr: string;
  arabicName: string;
  dateLabel: string;
  category: 'Major Eid' | 'Weekly Eid' | 'Sacred Night & Day';
  meaningEn: string;
  meaningUr: string;
  howItBeganEn: string;
  howItBeganUr: string;
  whatToDoEn: string[];
  whatToDoUr: string[];
  whatToAvoidEn: string[];
  takbeerOrDua?: {
    label: string;
    arabic: string;
    transliteration: string;
    urdu: string;
    english: string;
  };
  greeting?: string;
}

export const EIDS_DATA: EidOccasion[] = [
  {
    slug: 'eid-al-fitr',
    nameEn: 'Eid al-Fitr',
    nameUr: 'عید الفطر (میٹھی عید)',
    arabicName: 'عِيدُ الْفِطْرِ',
    dateLabel: '1st Shawwal (End of Ramadan)',
    category: 'Major Eid',
    meaningEn: 'Literally "Festival of Breaking the Fast." It celebrates completing the blessed month of Ramadan — a day of gratitude, generosity, joy, and forgiveness.',
    meaningUr: 'لفظی معنی: روزہ کھولنے کی خوشی۔ رمضان المبارک کے روزوں اور عبادتوں کی تکمیل پر اللہ کا شکر ادا کرنے کا مبارک دن۔',
    howItBeganEn: 'Before Islam, the people of Madinah had two annual festivals of play and amusement. After the Hijrah (2 AH), the Prophet Muhammad ﷺ informed them that Allah had replaced those days with two better days: Eid al-Fitr and Eid al-Adha (Sunan Abi Dawud 1134). The very first Eid al-Fitr was celebrated in 2 AH following the first obligatory Ramadan fast.',
    howItBeganUr: 'ہجرت سے پہلے مدینہ میں دو تہوار منائے جاتے تھے۔ ہجرت کے دوسرے سال (2 ہجری) میں نبی کریم ﷺ نے فرمایا کہ اللہ نے تمہیں ان سے بہتر دو دن عطا فرمائے ہیں: عید الفطر اور عید الاضحیٰ۔ پہلی عید الفطر رمضان کے پہلے فرض روزوں کے بعد 2 ہجری میں منائی گئی۔',
    whatToDoEn: [
      'Pay Sadaqatul Fitr (Fitrana) before the Eid prayer so every poor family can celebrate joyfully.',
      'Wake up early, perform Ghusl (full bath), wear your cleanest/best clothes, and apply fragrance (Attar).',
      'Eat an odd number of dates (or something sweet) before heading to the Eid prayer.',
      'Recite Takbeer quietly on the way to the prayer ground and offer the 2-Rakat Eid prayer in congregation.',
      'Take one route going to the prayer and return via a different route, greeting everyone warmly with "Eid Mubarak" and "Taqabbal Allahu minna wa minkum."',
      'Visit family, forgive disputes, give gifts to children, and remember the needy.',
    ],
    whatToDoUr: [
      'نمازِ عید سے پہلے صدقۃ الفطر (فطرانہ) ادا کریں تاکہ غریب گھرانے بھی خوشی میں شریک ہوں۔',
      'صبح جلدی اٹھیں، غسل کریں، صاف اور اچھا لباس پہنیں اور خوشبو لگائیں۔',
      'عید گاہ جانے سے پہلے طاق تعداد میں کھجوریں یا کوئی میٹھی چیز کھائیں۔',
      'راستے میں آہستہ آواز میں تکبیریں پڑھیں اور 2 رکعت واجب نمازِ عید باجماعت ادا کریں۔',
      'ایک راستے سے جائیں اور دوسرے سے واپس آئیں، سب کو عید مبارک کہیں۔',
      'رشتہ داروں سے ملیں، رنجشیں ختم کریں، اور بچوں و مستحقین کو خوش کریں۔',
    ],
    whatToAvoidEn: [
      'Fasting on the day of Eid (fasting is prohibited on 1st Shawwal).',
      'Delaying Sadaqatul Fitr until after the Eid prayer.',
      'Spending the entire day in neglect or forgetting the five daily prayers.',
    ],
    takbeerOrDua: {
      label: 'Takbeer of Eid',
      arabic: 'ٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ وَلِلَّٰهِ ٱلْحَمْدُ',
      transliteration: 'Allaahu Akbar, Allaahu Akbar, Laa ilaaha illallaahu Wallaahu Akbar, Allaahu Akbar wa lillaahil-hamd.',
      urdu: 'اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے، اللہ کے سوا کوئی معبود نہیں، اور اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے اور تمام تعریفیں اللہ ہی کے لیے ہیں۔',
      english: 'Allah is the Greatest, Allah is the Greatest. There is no deity except Allah. Allah is the Greatest, Allah is the Greatest, and to Allah belongs all praise.',
    },
    greeting: 'Taqabbal Allaahu minnaa wa minkum (May Allah accept from us and from you) · Eid Mubarak!',
  },
  {
    slug: 'eid-al-adha',
    nameEn: 'Eid al-Adha',
    nameUr: 'عید الاضحیٰ (بڑی عید / بقرہ عید)',
    arabicName: 'عِيدُ الْأَضْحَىٰ',
    dateLabel: '10th Dhul Hijjah (Season of Hajj)',
    category: 'Major Eid',
    meaningEn: 'Literally "Festival of Sacrifice." It honors complete trust, obedience, and devotion to Allah, coinciding with the final days of Hajj in Makkah.',
    meaningUr: 'لفظی معنی: قربانی کی عید۔ اللہ کی کامل اطاعت، ایثار، قربانی اور توکل کی یاد کا عظیم تہوار۔',
    howItBeganEn: 'Eid al-Adha commemorates the extraordinary devotion of Prophet Ibrahim (AS) and his son Prophet Ismail (AS). When Ibrahim (AS) saw in a true dream that he was commanded to sacrifice his beloved son, both father and son submitted wholly to Allah\'s will. Allah stopped the sacrifice and sent a ram from Paradise in Ismail\'s place (Surah As-Saffat 37:102–107). It was established by the Prophet Muhammad ﷺ in 2 AH.',
    howItBeganUr: 'یہ عید حضرت ابراہیمؑ اور ان کے بیٹے حضرت اسماعیلؑ کی عظیم قربانی کی یاد میں منائی جاتی ہے۔ جب اللہ نے حضرت ابراہیمؑ کو خواب میں بیٹے کی قربانی کا حکم دیا تو باپ اور بیٹا دونوں راضی ہو گئے۔ اللہ نے ان کا اخلاص قبول فرمایا اور جنت سے ایک مینڈھا قربانی کے لیے بھیجا (سورۃ الصافات ۳۷:۱۰۲-۱۰۷)۔',
    whatToDoEn: [
      'Recite Takbeer-e-Tashreeq aloud after every Farz prayer from Fajr of 9th Dhul Hijjah until Asr of 13th Dhul Hijjah.',
      'For those NOT performing Hajj, fasting on the Day of Arafah (9th Dhul Hijjah) expiates sins of two years (Sahih Muslim 1162).',
      'Perform Ghusl, wear clean modest clothes, apply fragrance, and refrain from eating BEFORE Eid prayer (eat first from the Qurbani meat if easy).',
      'Offer the 2-Rakat Eid al-Adha prayer and listen attentively to the Khutbah.',
      'Perform Qurbani (Udhiyah) if financially able (10th–12th Dhul Hijjah), dividing meat into three parts: family, relatives/friends, and the poor.',
    ],
    whatToDoUr: [
      '9 ذی الحجہ کی فجر سے 13 ذی الحجہ کی عصر تک ہر فرض نماز کے بعد تکبیرِ تشریق بلند آواز سے پڑھیں۔',
      'جو حاجی نہیں ہیں ان کے لیے یومِ عرفہ (9 ذی الحجہ) کا روزہ دو سال کے گناہوں کا کفارہ ہے۔',
      'عید کے دن غسل کریں، اچھا لباس پہنیں، اور نمازِ عید سے پہلے کچھ نہ کھائیں بلکہ قربانی کے گوشت سے آغاز کریں۔',
      '2 رکعت نمازِ عید باجماعت ادا کریں اور خطبہ سنیں۔',
      'صاحبِ نصاب لوگ قربانی کریں اور گوشت تین حصوں میں تقسیم کریں: اپنا گھر، رشتہ دار و دوست، اور غریب و مساکین۔',
    ],
    whatToAvoidEn: [
      'Fasting during 10th, 11th, 12th, and 13th Dhul Hijjah (prohibited).',
      'Showing off about the price/size of the sacrificial animal — Allah accepts only sincerity and Taqwa (Quran 22:37).',
      'Neglecting cleanliness or kindness to animals.',
    ],
    takbeerOrDua: {
      label: 'Takbeer-e-Tashreeq',
      arabic: 'ٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ وَلِلَّٰهِ ٱلْحَمْدُ',
      transliteration: 'Allaahu Akbar, Allaahu Akbar, Laa ilaaha illallaahu Wallaahu Akbar, Allaahu Akbar wa lillaahil-hamd.',
      urdu: 'اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے، اللہ کے سوا کوئی معبود نہیں، اللہ سب سے بڑا ہے اور تمام تعریفیں اللہ ہی کے لیے ہیں۔',
      english: 'Allah is the Greatest, Allah is the Greatest; there is none worthy of worship but Allah; Allah is the Greatest, and all praise is for Allah.',
    },
    greeting: 'Eid al-Adha Mubarak! May Allah accept your sacrifices and prayers.',
  },
  {
    slug: 'jumuah',
    nameEn: 'Jumu\'ah (Weekly Eid)',
    nameUr: 'یومِ جمعہ (ہفتہ وار عید)',
    arabicName: 'يَوْمُ الْجُمُعَةِ',
    dateLabel: 'Every Friday',
    category: 'Weekly Eid',
    meaningEn: 'Called "the Master of Days" and a weekly Eid for believers — a day of gathering, forgiveness, Surah Al-Kahf, and abundant Durood.',
    meaningUr: 'مسلمانوں کی ہفتہ وار عید اور تمام دنوں کا سردار — اجتماع، مغفرت، سورۃ الکہف اور درود شریف کا بابرکت دن۔',
    howItBeganEn: 'The Prophet Muhammad ﷺ stated that Adam (AS) was created on Friday, entered Paradise on Friday, and the Hour will occur on Friday (Sahih Muslim 854). Jumu\'ah prayer replaced Dhuhr on Fridays as a weekly gathering of unity and reflection.',
    howItBeganUr: 'نبی کریم ﷺ نے فرمایا کہ جمعہ بہترین دن ہے، اسی دن حضرت آدمؑ پیدا ہوئے اور اسی دن جنت میں داخل کیے گئے (صحیح مسلم ۸۵۴)۔ اس دن کی نمازِ جمعہ امت کے اتحاد، خطبہ اور ذکر کا خاص دن ہے۔',
    whatToDoEn: [
      'Take a Ghusl (Friday bath), clip nails, wear clean clothes, and apply fragrance.',
      'Recite Surah Al-Kahf (Surah 18) for light between two Fridays.',
      'Send abundant Durood/Salawat upon Prophet Muhammad ﷺ throughout the day.',
      'Arrive early for Jumu\'ah prayer, sit quietly during the Khutbah, and make extra Dua during the final hour before Maghrib.',
    ],
    whatToDoUr: [
      'غسل کریں، ناخن تراشیں، صاف کپڑے پہنیں اور خوشبو لگائیں۔',
      'سورۃ الکہف کی تلاوت کریں (اگلے جمعہ تک نور رہتا ہے)۔',
      'کثرت سے درود شریف پڑھیں۔',
      'مسجد جلدی جائیں، خاموشی سے خطبہ سنیں، اور عصر کے بعد مغرب تک قبولیت کی گھڑی میں خوب دعا مانگیں۔',
    ],
    whatToAvoidEn: [
      'Talking or using the phone during the Friday Khutbah.',
      'Missing three consecutive Jumu\'ah prayers without valid excuse.',
    ],
    greeting: 'Jumu\'ah Mubarak!',
  },
  {
    slug: 'eid-milad-un-nabi',
    nameEn: 'Eid Milad-un-Nabi (Mawlid ﷺ)',
    nameUr: 'عید میلاد النبی ﷺ (12 ربیع الاول)',
    arabicName: 'المَوْلِدُ النَّبَوِيُّ الشَّرِيفُ',
    dateLabel: '12th Rabi\' al-Awwal (Traditional)',
    category: 'Sacred Night & Day',
    meaningEn: 'Commemorates the birth of the final Messenger, Prophet Muhammad ﷺ — Mercy to all Worlds (Rahmatul-lil-Alamin).',
    meaningUr: 'رحمۃ للعالمین حضرت محمد مصطفیٰ ﷺ کی ولادتِ باسعادت اور آپ کی سیرتِ طیبہ کی یاد کا دن۔',
    howItBeganEn: 'The Prophet ﷺ was born in Makkah in the Year of the Elephant (~570 CE). When asked why he fasted on Mondays, he replied: "That is the day I was born and the day I received revelation" (Sahih Muslim 1162). Later centuries saw widespread gatherings of Seerah, charity, and Durood on 12th Rabi\' al-Awwal (though scholars respectfully differ on formal annual ceremonies).',
    howItBeganUr: 'نبی کریم ﷺ عام الفیل میں مکہ مکرمہ میں پیدا ہوئے۔ پیر کے روزے کے بارے میں آپ ﷺ نے فرمایا: "اسی دن میری ولادت ہوئی اور اسی دن مجھ پر وحی نازل ہوئی" (صحیح مسلم ۱۱۶۲)۔ مختلف اسلامی علاقوں میں 12 ربیع الاول کو سیرت النبی کے بیانات، درود شریف اور صدقہ خیرات کے ساتھ محبت کا اظہار کیا جاتا ہے۔ (علماء میں سالانہ رسومات کے طریقے پر باادب علمی اختلاف موجود ہے۔)',
    whatToDoEn: [
      'Send abundant Durood and Salawat upon the Prophet ﷺ every day.',
      'Study and share authentic stories from the Seerah (life, mercy, honesty, and patience of the Prophet ﷺ).',
      'Fast on Mondays following his Sunnah, feed the poor, and strengthen kindness to parents and neighbors.',
    ],
    whatToDoUr: [
      'کثرت سے درود و سلام پڑھیں۔',
      'سیرت النبی ﷺ کا مطالعہ کریں اور آپ کے اخلاقِ حسنہ کو اپنی زندگی میں اپنائیں۔',
      'پیر کا مسنون روزہ رکھیں، غریبوں کو کھانا کھلائیں اور والدین و پڑوسیوں سے حسنِ سلوک کریں۔',
    ],
    whatToAvoidEn: [
      'Loud noise blocking prayers/hospitals, wasteful spending, or arguments between fellow Muslims.',
    ],
    greeting: 'Sallallahu Alayhi wa Sallam!',
  },
  {
    slug: 'laylatul-qadr',
    nameEn: 'Laylatul Qadr (Night of Power)',
    nameUr: 'شبِ قدر (لیلة القدر)',
    arabicName: 'لَيْلَةُ الْقَدْرِ',
    dateLabel: 'Odd nights of last 10 days of Ramadan (esp. 27th)',
    category: 'Sacred Night & Day',
    meaningEn: 'The "Night of Decree/Power" — better than 1,000 months (~83+ years) of worship.',
    meaningUr: 'ہزار مہینوں سے بہتر بابرکت رات جس میں قرآنِ مجید لوحِ محفوظ سے آسمانِ دنیا پر نازل ہوا۔',
    howItBeganEn: 'The Noble Quran was first revealed on Laylatul Qadr (Surah Al-Qadr 97:1–5). On this blessed night, angels including Jibreel (AS) descend with mercy, peace, and Allah\'s decrees until dawn.',
    howItBeganUr: 'اسی مبارک رات میں قرآنِ کریم کا نزول شروع ہوا اور فرشتے حضرت جبریلؑ کے ساتھ امن و سلامتی لے کر فجر تک زمین پر اترتے ہیں (سورۃ القدر)۔',
    whatToDoEn: [
      'Seek it sincerely in the odd nights (21, 23, 25, 27, 29) of the last 10 days of Ramadan.',
      'Pray Tahajjud/Nafl, recite the Quran, perform Istighfar, and give secret charity.',
      'Repeat frequently the special Dua taught by the Prophet ﷺ to Aisha (RA).',
    ],
    whatToDoUr: [
      'رمضان کے آخری عشرے کی طاق راتوں (21، 23، 25، 27، 29) میں عبادت کا اہتمام کریں۔',
      'نفل، تہجد، تلاوتِ قرآن، استغفار اور صدقہ کریں۔',
      'حضرت عائشہؓ کو سکھائی گئی خاص دعا کثرت سے پڑھیں۔',
    ],
    whatToAvoidEn: [
      'Wasting the last 10 nights on shopping, scrolling, or staying up without remembrance.',
    ],
    takbeerOrDua: {
      label: 'Dua of Laylatul Qadr',
      arabic: 'ٱللَّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ ٱلْعَفْوَ فَٱعْفُ عَنِّي',
      transliteration: 'Allaahumma innaka \'Afuwwun tuhibbul-\'afwa fa\'fu \'annee.',
      urdu: 'اے اللہ! بے شک تو بہت معاف کرنے والا ہے، معاف کرنے کو پسند فرماتا ہے، پس مجھے معاف فرما دے۔',
      english: 'O Allah, You are Pardoning and love to pardon, so pardon me.',
    },
  },
  {
    slug: 'shab-e-barat',
    nameEn: 'Shab-e-Barat (Mid-Sha\'ban)',
    nameUr: 'شبِ برات (15 شعبان)',
    arabicName: 'لَيْلَةُ النِّصْفِ مِنْ شَعْبَانَ',
    dateLabel: 'Night of 15th Sha\'ban',
    category: 'Sacred Night & Day',
    meaningEn: 'The Night of Forgiveness/Freedom — an opportunity for quiet repentance, mercy, and preparing the heart for Ramadan.',
    meaningUr: 'مغفرت اور توبہ کی رات — رمضان المبارک کی تیاری کے لیے اللہ سے بخشش اور خیر طلب کرنے کا موقع۔',
    howItBeganEn: 'Mentioned in traditions as the middle night of Sha\'ban in which Allah looks with mercy upon His creation and forgives all except those holding shirk or deep resentment/grudges (Ibn Majah 1390 — graded by various scholars).',
    howItBeganUr: 'روایات میں آتا ہے کہ شعبان کی پندرہویں رات میں اللہ تعالیٰ اپنی مخلوق پر رحمت کی نظر فرماتا ہے اور مشرک و کینہ پرور کے سوا سب کی مغفرت فرما دیتا ہے۔',
    whatToDoEn: [
      'Forgive family, friends, and neighbors — clear the heart of envy and grudges.',
      'Pray quietly alone at home, recite Quran, make sincere Istighfar, and pray for deceased loved ones.',
      'Prepare your Ramadan goals and fast voluntarily during Sha\'ban (Sunnah of the Prophet ﷺ).',
    ],
    whatToDoUr: [
      'دل کو کینہ اور رنجشوں سے صاف کریں اور آپس میں معافی تلافی کریں۔',
      'گھر میں خاموشی سے نوافل، تلاوتِ قرآن، استغفار اور مرحومین کے لیے دعا کریں۔',
      'رمضان کی تیاری کریں اور شعبان کے نفلی روزوں کا اہتمام کریں۔',
    ],
    whatToAvoidEn: [
      'Fireworks, dangerous stunts, wasteful illumination, or turning a night of quiet forgiveness into noise.',
    ],
  },
  {
    slug: 'shab-e-meraj',
    nameEn: 'Shab-e-Meraj (Night Journey)',
    nameUr: 'شبِ معراج (27 رجب)',
    arabicName: 'الإِسْرَاءُ وَالمِعْرَاجُ',
    dateLabel: 'Traditionally remembered on 27th Rajab',
    category: 'Sacred Night & Day',
    meaningEn: 'The miraculous night journey (Isra) from Makkah to Masjid al-Aqsa and ascension (Mi\'raj) through the heavens, where the 5 daily prayers were gifted.',
    meaningUr: 'وہ معجزانہ رات جب نبی کریم ﷺ مکہ سے بیت المقدس اور پھر آسمانوں پر تشریف لے گئے اور پانچ وقت کی نمازوں کا تحفہ عطا ہوا۔',
    howItBeganEn: 'Recorded in Surah Al-Isra (17:1) and authentic Hadiths (Bukhari 3887, Muslim 162). Following the Year of Sorrow, Allah comforted Prophet Muhammad ﷺ with this extraordinary honor, led all Prophets in prayer at Masjid al-Aqsa, and bestowed the gift of Salah.',
    howItBeganUr: 'قرآن (سورۃ الاسراء ۱۷:۱) اور صحیح احادیث میں بیان کردہ عظیم معجزہ، جس میں نبی کریم ﷺ نے بیت المقدس میں تمام انبیاء کی امامت فرمائی اور آسمانوں پر پانچ وقت کی فرض نمازوں کا تحفہ ملا۔',
    whatToDoEn: [
      'Reflect on the blessing of the 5 daily prayers and renew consistency in Salah.',
      'Read Surah Al-Isra (17) and the story of Isra wal-Mi\'raj with family.',
      'Make extra Dua for peace and Masjid al-Aqsa.',
    ],
    whatToDoUr: [
      'پانچ وقت کی نماز کی پابندی کا عہد تازہ کریں۔',
      'سورۃ الاسراء کی تلاوت کریں اور واقعہ معراج پڑھیں۔',
      'مسجدِ اقصیٰ اور امت کی سلامتی کے لیے دعا کریں۔',
    ],
    whatToAvoidEn: [
      'Neglecting the 5 daily obligatory prayers while observing special nights.',
    ],
  },
  {
    slug: 'ashura',
    nameEn: 'Islamic New Year & Ashura',
    nameUr: 'اسلامی نیا سال اور یومِ عاشورہ (10 محرم)',
    arabicName: 'عَاشُورَاءُ',
    dateLabel: '1st & 10th Muharram',
    category: 'Sacred Night & Day',
    meaningEn: 'Muharram opens the Hijri calendar (starting from the Prophet\'s migration in 622 CE). Ashura (10th Muharram) marks Allah\'s deliverance of Prophet Musa (AS) and is also remembered with solemn respect for the martyrdom of Imam Husayn (RA) at Karbala.',
    meaningUr: 'محرم ہجری سال کا پہلا مہینہ ہے۔ 10 محرم (عاشورہ) حضرت موسیٰؑ کی نجات اور واقعہ کربلا میں حضرت امام حسینؓ کی عظیم شہادت کی یاد کا دن ہے۔',
    howItBeganEn: 'When the Prophet ﷺ came to Madinah and saw the Jews fasting on the 10th of Muharram in gratitude for Allah saving Musa (AS) from Pharaoh, he said "We have more right to Musa than they" and fasted on it, encouraging Muslims to fast the 9th & 10th (or 10th & 11th) (Bukhari 2004, Muslim 1134). Later in 61 AH, Imam Husayn (RA) was martyred standing for truth and justice.',
    howItBeganUr: 'نبی کریم ﷺ نے حضرت موسیٰؑ کی فرعون سے نجات کے شکر میں 10 محرم کا روزہ رکھا اور مسلمانوں کو 9 اور 10 (یا 10 اور 11) محرم کے روزے رکھنے کی ترغیب دی (صحیح بخاری ۲۰۰۴)۔ بعد ازاں 61 ہجری میں کربلا کے میدان میں نواسہِ رسول حضرت امام حسینؓ اور ان کے ساتھی حق و صداقت پر شہید ہوئے۔',
    whatToDoEn: [
      'Fast on 9th & 10th Muharram (or 10th & 11th) — expiates the minor sins of the previous year (Sahih Muslim 1162).',
      'Be generous to family, give charity, and remember the sacrifice and steadfastness of Imam Husayn (RA) with dignity and prayers.',
    ],
    whatToDoUr: [
      '9 اور 10 محرم (یا 10 اور 11) کا روزہ رکھیں — پچھلے ایک سال کے صغیرہ گناہوں کا کفارہ ہے۔',
      'گھر والوں پر کشادگی کریں، صدقہ دیں، اور حضرت امام حسینؓ و شہدائے کربلا کی قربانی کو ادب اور دعاؤں کے ساتھ یاد کریں۔',
    ],
    whatToAvoidEn: [
      'Self-harm, cursing, or creating division between Muslims.',
    ],
  },
];
