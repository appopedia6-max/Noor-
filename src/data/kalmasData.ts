export interface KalmaItem {
  id: number;
  slug: string;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  arabic: string;
  transliteration: string;
  urdu: string;
  english: string;
  significanceEn: string;
  significanceUr: string;
}

export const KALMAS_DATA: KalmaItem[] = [
  {
    id: 1,
    slug: 'tayyabah',
    titleEn: 'First Kalma — Tayyabah',
    titleUr: 'پہلا کلمہ طیبہ',
    subtitleEn: 'Word of Purity',
    arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَّسُولُ ٱللَّٰهِ',
    transliteration: 'Laa ilaaha illallaahu Muhammadur Rasoolullaah',
    urdu: 'اللہ کے سوا کوئی معبود نہیں، حضرت محمد ﷺ اللہ کے رسول ہیں۔',
    english: 'There is no deity worthy of worship except Allah; Muhammad ﷺ is the Messenger of Allah.',
    significanceEn: 'The foundation of Islamic faith declaring the absolute Oneness of Allah (Tawheed) and affirming the prophethood of Muhammad ﷺ.',
    significanceUr: 'یہ اسلام کی بنیاد ہے جس میں اللہ کی وحدانیت اور حضرت محمد ﷺ کی رسالت کا اقرار کیا جاتا ہے۔',
  },
  {
    id: 2,
    slug: 'shahadat',
    titleEn: 'Second Kalma — Shahadat',
    titleUr: 'دوسرا کلمہ شہادت',
    subtitleEn: 'Word of Testimony',
    arabic: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    transliteration: 'Ash-hadu allaa ilaaha illallaahu wahdahoo laa shareeka lahoo, wa ash-hadu anna Muhammadan \'abduhoo wa Rasooluh.',
    urdu: 'میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ حضرت محمد ﷺ اس کے بندے اور رسول ہیں۔',
    english: 'I bear witness that there is no deity worthy of worship except Allah alone, without any partner; and I bear witness that Muhammad ﷺ is His servant and His Messenger.',
    significanceEn: 'Spoken aloud with conviction upon entering Islam, during the Adhan, and after completing Wudu.',
    significanceUr: 'دینِ اسلام میں داخل ہونے، اذان کے دوران، اور وضو کے بعد اس شہادت کو پڑھنے کی بڑی فضیلت ہے۔',
  },
  {
    id: 3,
    slug: 'tamjeed',
    titleEn: 'Third Kalma — Tamjeed',
    titleUr: 'تیسرا کلمہ تمجید',
    subtitleEn: 'Word of Glorification',
    arabic: 'سُبْحَانَ ٱللَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ وَلَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ ٱلْعَلِيِّ ٱلْعَظِيمِ',
    transliteration: 'Subhaanallaahi walhamdu lillaahi wa laa ilaaha illallaahu wallaahu Akbar; wa laa hawla wa laa quwwata illaa billaahil-\'Aliyyil-\'Azeem.',
    urdu: 'پاک ہے اللہ اور سب تعریفیں اللہ ہی کے لیے ہیں، اور اللہ کے سوا کوئی معبود نہیں، اور اللہ سب سے بڑا ہے، اور گناہوں سے بچنے کی طاقت اور نیکی کرنے کی توفیق نہیں مگر اللہ ہی کی طرف سے جو بہت بلند اور عظیم ہے۔',
    english: 'Glory be to Allah, all praise is for Allah, there is no deity except Allah, and Allah is the Greatest. There is no might nor power except with Allah, the Most High, the Supreme.',
    significanceEn: 'Combines the four most beloved phrases of remembrance (Dhikr) to Allah — bringing immense reward and serenity to the heart.',
    significanceUr: 'اس کلمے میں اللہ کے پسندیدہ ترین اذکار جمع ہیں جن کے پڑھنے سے دل کو سکون اور بے شمار اجر ملتا ہے۔',
  },
  {
    id: 4,
    slug: 'tawheed',
    titleEn: 'Fourth Kalma — Tawheed',
    titleUr: 'چوتھا کلمہ توحید',
    subtitleEn: 'Word of Oneness',
    arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ حَيٌّ لَّا يَمُوتُ أَبَدًا أَبَدًا ذُو ٱلْجَلَالِ وَٱلْإِكْرَامِ بِيَدِهِ ٱلْخَيْرُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'Laa ilaaha illallaahu wahdahoo laa shareeka lah, lahul-mulku wa lahul-hamdu yuhyee wa yumeetu wa huwa Hayyul-laa yamootu abadan abadaa, Zul-Jalaali wal-Ikraam, bi-yadihil-khayru wa huwa \'alaa kulli shay\'in Qadeer.',
    urdu: 'اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اسی کے لیے بادشاہت ہے اور اسی کے لیے سب تعریفیں ہیں، وہی زندہ کرتا ہے اور مارتا ہے، اور وہ ہمیشہ زندہ رہنے والا ہے کبھی نہیں مرے گا، عظمت اور بزرگی والا ہے، اسی کے ہاتھ میں بھلائی ہے اور وہ ہر چیز پر قادر ہے۔',
    english: 'There is no deity except Allah alone without partner. To Him belongs the dominion and to Him belongs all praise. He gives life and causes death, and He is Ever-Living and will never die. Possessor of majesty and honor, in His hand is all goodness, and He is over all things Capable.',
    significanceEn: 'Affirms Allah\'s complete sovereignty over life, provision, and creation, inspiring total trust and humility.',
    significanceUr: 'یہ کلمہ اللہ کی بادشاہت، زندگی و موت پر قدرت، اور تمام بھلائیوں کے خالق ہونے کا کامل اعلان ہے۔',
  },
  {
    id: 5,
    slug: 'istighfar',
    titleEn: 'Fifth Kalma — Istighfar',
    titleUr: 'پانچواں کلمہ استغفار',
    subtitleEn: 'Word of Penitence',
    arabic: 'أَسْتَغْفِرُ ٱللَّٰهَ رَبِّي مِنْ كُلِّ ذَنۢبٍ أَذْنَبْتُهُ عَمْدًا أَوْ خَطَأً سِرًّا أَوْ عَلَانِيَةً وَأَتُوبُ إِلَيْهِ مِنَ ٱلذَّنۢبِ ٱلَّذِي أَعْلَمُ وَمِنَ ٱلذَّنۢبِ ٱلَّذِي لَا أَعْلَمُ إِنَّكَ أَنْتَ عَلَّامُ ٱلْغُيُوبِ وَسَتَّارُ ٱلْعُيُوبِ وَغَفَّارُ ٱلذُّنُوبِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ ٱلْعَلِيِّ ٱلْعَظِيمِ',
    transliteration: 'Astaghfirullaaha Rabbee min kulli zambin aznabtuhoo \'amdan aw khata\'an sirran aw \'alaaniyatan, wa atoobu ilayhi minaz-zambil-lazee a\'lamu wa minaz-zambil-lazee laa a\'lam, innaka Anta \'Allaamul-ghuyoobi wa Sattaarul-\'uyoobi wa Ghaffaaruz-zunoob, wa laa hawla wa laa quwwata illaa billaahil-\'Aliyyil-\'Azeem.',
    urdu: 'میں اللہ سے، جو میرا رب ہے، ہر اس گناہ کی معافی مانگتا ہوں جو میں نے جان بوجھ کر یا انجانے میں، چھپ کر یا ظاہر کیا، اور میں اس کے حضور توبہ کرتا ہوں اس گناہ سے جو میں جانتا ہوں اور اس سے بھی جو میں نہیں جانتا۔ بے شک تو غیبوں کا جاننے والا، عیبوں کا چھپانے والا، اور گناہوں کا بخشنے والا ہے، اور گناہ سے بچنے اور نیکی کرنے کی طاقت صرف اللہ ہی کی طرف سے ہے۔',
    english: 'I seek forgiveness from Allah, my Lord, from every sin I committed knowingly or unknowingly, secretly or openly, and I turn in repentance to Him from the sin I know and the sin I do not know. Truly You are the Knower of the unseen, the Concealer of faults, and the Forgiver of sins. There is no might nor power except with Allah, the Most High, the Supreme.',
    significanceEn: 'A heartfelt prayer of repentance covering all sins — intentional or forgotten, hidden or open.',
    significanceUr: 'یہ کلمہ اللہ سے سچی توبہ اور ہر معلوم و نامعلوم گناہ کی بخشش مانگنے کی جامع دعا ہے۔',
  },
  {
    id: 6,
    slug: 'radd-e-kufr',
    titleEn: 'Sixth Kalma — Radd-e-Kufr',
    titleUr: 'چھٹا کلمہ ردِ کفر',
    subtitleEn: 'Word of Rejecting Disbelief',
    arabic: 'ٱللَّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَّأَنَا أَعْلَمُ بِهِ وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهِ تُبْتُ عَنْهُ وَتَبَرَّأْتُ مِنَ ٱلْكُفْرِ وَٱلشِّرْكِ وَٱلْكِذْبِ وَٱلْغِيبَةِ وَٱلْبِدْعَةِ وَٱلنَّمِيمَةِ وَٱلْفَوَاحِشِ وَٱلْبُهْتَانِ وَٱلْمَعَاصِي كُلِّهَا وَأَسْلَمْتُ وَأَقُولُ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَّسُولُ ٱللَّٰهِ',
    transliteration: 'Allaahumma innee a\'oozu bika min an ushrika bika shay\'an wa anaa a\'lamu bihee, wa astaghfiruka limaa laa a\'lamu bihee, tubtu \'anhu wa tabarra\'tu minal-kufri wash-shirki wal-kizbi wal-gheebati wal-bid\'ati wan-nameemati wal-fawaahishi wal-buhtaani wal-ma\'aasee kullihaa, wa aslamtu wa aqoolu laa ilaaha illallaahu Muhammadur Rasoolullaah.',
    urdu: 'اے اللہ! میں تیری پناہ مانگتا ہوں اس بات سے کہ جان بوجھ کر تیرے ساتھ کسی کو شریک ٹھہراؤں، اور تجھ سے معافی مانگتا ہوں اس گناہ سے جسے میں نہیں جانتا۔ میں نے اس سے توبہ کی اور کفر، شرک، جھوٹ، غیبت، بدعت، چغل خوری، بے حیائی، بہتان اور تمام گناہوں سے بیزاری اختیار کی، اور میں اسلام لایا اور کہتا ہوں: اللہ کے سوا کوئی معبود نہیں، حضرت محمد ﷺ اللہ کے رسول ہیں۔',
    english: 'O Allah, I seek refuge in You from associating any partner with You knowingly, and I ask Your forgiveness for what I do not know. I repent from it and free myself from disbelief, polytheism, falsehood, backbiting, innovation, slander, indecency, false accusation, and all sins. I submit and declare: There is no deity except Allah; Muhammad ﷺ is the Messenger of Allah.',
    significanceEn: 'Renews purity of belief by turning away from shirk, falsehood, backbiting, and every harm to the heart and community.',
    significanceUr: 'یہ کلمہ شرک، جھوٹ، غیبت اور تمام برائیوں سے بچ کر ایمان کو تازہ اور خالص رکھنے کا عہد ہے۔',
  },
];
