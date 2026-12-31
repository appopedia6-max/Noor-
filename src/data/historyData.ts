import type { HistoryTopic } from '../types';

export const HISTORY_ERAS = [
  'All',
  'Prophetic Era',
  'Rightly Guided Caliphate',
  'Golden Age',
  'Heritage & Architecture',
];

const IMG_COURTYARD = '/src/assets/images/hero_courtyard_light_1798709348386.jpg';
const IMG_MANUSCRIPT = '/src/assets/images/card_quran_manuscript_1798709348398.jpg';
const IMG_LIBRARY = '/src/assets/images/card_library_archive_1798709349661.jpg';
const IMG_ARCH = '/src/assets/images/card_history_architecture_1798709350234.jpg';
const IMG_PRAYER = '/src/assets/images/card_prayer_serenity_1798709350520.jpg';

export const HISTORY_DATA: HistoryTopic[] = [
  {
    slug: 'first-revelation-cave-hira',
    index: '01',
    title: 'The First Revelation at Cave Hira',
    arabicTitle: 'غارِ حراء اور پہلی وحی',
    subtitle: 'How a single word — "Read" — reshaped human history from a quiet hillside above Makkah.',
    era: 'Prophetic Era',
    period: '610 CE',
    hijriDate: '13 Years Before Hijrah',
    location: 'Jabal al-Noor, Makkah',
    readTime: '5 min read',
    image: IMG_MANUSCRIPT,
    keyFigures: ['Prophet Muhammad ﷺ', 'Angel Jibril (AS)', 'Khadijah bint Khuwaylid (RA)', 'Waraqah ibn Nawfal'],
    summary: 'At the age of forty, seeking solitude from the unrest of Makkan society, the Prophet Muhammad ﷺ regularly retreated to Cave Hira on Jabal al-Noor. In the stillness of Ramadan, Angel Jibril appeared with the opening verses of Surah Al-Alaq.',
    pullQuote: {
      text: 'Read in the name of your Lord who created — created man from a clinging substance. Read, and your Lord is the most Generous, who taught by the pen.',
      attribution: 'Surah Al-Alaq, 96:1–4',
    },
    sections: [
      {
        heading: 'A Season of Quiet Reflection',
        paragraphs: [
          'For years prior to prophethood, Muhammad ﷺ felt deeply uneasy with the tribal pride, injustice toward orphans, and idol worship surrounding him in Makkah. He began withdrawing to a small mountain hollow overlooking the Kaaba known as Ghar-e-Hira.',
          'There he carried simple provisions of water and dates, spending tranquil nights in contemplation (tahannuth). This discipline of stillness prepared the heart for the weight of revelation.',
        ],
      },
      {
        heading: 'The Night of Power & The First Command',
        paragraphs: [
          'During the blessed month of Ramadan in 610 CE, the angel Jibril (Gabriel) entered the cave and commanded: "Iqra" — Read! When Muhammad ﷺ answered that he could not read, the angel embraced him gently and repeated the command three times before revealing the first five verses of Surah Al-Alaq.',
          'Remarkably, the very first chapter of revelation did not begin with conquest, wealth, or decree. It opened with reading, knowledge, creation, and the dignity of the pen.',
        ],
      },
      {
        heading: 'Comfort & Steadfastness at Home',
        paragraphs: [
          'Returning trembling to Makkah, the Prophet ﷺ sought solace with his wife, Khadijah bint Khuwaylid (RA). Her calm reassurance remains one of history\'s finest portraits of partnership: she reminded him that Allah would never disgrace a person who keeps family ties, honors guests, helps the burdened, and stands for truth.',
          'She then accompanied him to her wise cousin Waraqah ibn Nawfal, who confirmed that this was the same noble angel sent to Prophet Musa (AS) centuries before.',
        ],
      },
    ],
    timeline: [
      { year: 'c. 607 CE', event: 'Prophet ﷺ begins regular spiritual retreats to Cave Hira.' },
      { year: 'Ramadan 610 CE', event: 'Angel Jibril delivers the first five verses of Surah Al-Alaq.' },
      { year: 'Same Day', event: 'Khadijah (RA) comforts the Prophet ﷺ and becomes the first believer.' },
      { year: '610–613 CE', event: 'Early believers gather quietly in Makkah to learn the Quran.' },
    ],
    takeaways: [
      'Knowledge, reading, and gratitude stand at the very foundation of Islam.',
      'Solitude and reflection strengthen moral clarity before great responsibility.',
      'Supportive, compassionate companionship steadies the heart in moments of awe.',
    ],
    relatedAyah: { surahId: 96, ayahNumber: 1, label: 'Read Surah Al-Alaq 96:1' },
    relatedHadithId: 'bukhari-1',
  },
  {
    slug: 'hijrah-journey-to-madinah',
    index: '02',
    title: 'The Hijrah: Journey to Madinah',
    arabicTitle: 'ہجرتِ مدینہ',
    subtitle: 'A migration of faith that opened a new calendar, sanctuary, and brotherhood in the Arabian desert.',
    era: 'Prophetic Era',
    period: '622 CE',
    hijriDate: '1 AH',
    location: 'Makkah to Yathrib (Madinah)',
    readTime: '6 min read',
    image: IMG_COURTYARD,
    keyFigures: ['Prophet Muhammad ﷺ', 'Abu Bakr as-Siddiq (RA)', 'Ali ibn Abi Talib (RA)', 'Asma bint Abi Bakr (RA)'],
    summary: 'After thirteen years of patient perseverance under severe persecution in Makkah, the Muslim community migrated north to Yathrib — soon renamed Al-Madinah al-Munawwarah, the Radiant City.',
    pullQuote: {
      text: 'Do not grieve; indeed Allah is with us.',
      attribution: 'Surah At-Tawbah, 9:40 — Spoken inside Cave Thawr',
    },
    sections: [
      {
        heading: 'Patience Amidst Hardship',
        paragraphs: [
          'For over a decade, early Muslims endured boycotts, ridicule, and physical danger while remaining unwaveringly committed to monotheism and dignity. When delegates from Yathrib embraced Islam and invited the Prophet ﷺ as a trusted leader and peacemaker, a door of hope opened.',
          'Quietly, families departed Makkah in small groups so they could practice faith freely without breaking the bonds of prayer and community.',
        ],
      },
      {
        heading: 'Three Quiet Days in Cave Thawr',
        paragraphs: [
          'Accompanied only by his lifelong friend Abu Bakr (RA), the Prophet ﷺ took an unexpected southern route toward Mount Thawr. While trackers searched close above the entrance, Abu Bakr whispered his worry. The Prophet\'s calm reply — "Do not grieve; indeed Allah is with us" — became a timeless anchor for believers facing uncertainty.',
          'Asma bint Abi Bakr (RA) bravely carried food to them each evening, earning the honored title Dhat an-Nitaqayn (She of the Two Waistbands).',
        ],
      },
      {
        heading: 'The Dawn of the Islamic Calendar',
        paragraphs: [
          'Arriving in Quba, the Prophet ﷺ laid the foundations of the first mosque in Islam. Entering Madinah shortly after, he established a profound bond of brotherhood (Mu\'akhat) between the Muhajirun (migrants) and the Ansar (helpers).',
          'Years later, Caliph Umar (RA) rightly chose the Hijrah — rather than a birth or battle — as Year 1 of the Islamic calendar, symbolizing that faith begins anew whenever a community chooses truth and service.',
        ],
      },
    ],
    timeline: [
      { year: '620–622 CE', event: 'Pledges of Aqabah bring delegates from Yathrib into Islam.' },
      { year: 'Safar 1 AH', event: 'The Prophet ﷺ and Abu Bakr (RA) shelter inside Cave Thawr.' },
      { year: 'Rabi\' al-Awwal 1 AH', event: 'Arrival in Quba and establishment of Masjid Quba.' },
      { year: '1 AH', event: 'Building of Al-Masjid an-Nabawi and brotherhood between Ansar and Muhajirun.' },
    ],
    takeaways: [
      'Careful planning and steadfast trust in Allah (tawakkul) walk hand in hand.',
      'True community measures hospitality by how generously it welcomes newcomers.',
    ],
    relatedAyah: { surahId: 9, ayahNumber: 40, label: 'Read Surah At-Tawbah 9:40' },
  },
  {
    slug: 'charter-of-madinah',
    index: '03',
    title: 'The Charter of Madinah',
    arabicTitle: 'میثاقِ مدینہ',
    subtitle: 'One of history\'s earliest written constitutions fostering shared citizenship, religious freedom, and civic justice.',
    era: 'Prophetic Era',
    period: '622 CE',
    hijriDate: '1 AH',
    location: 'Madinah',
    readTime: '5 min read',
    image: IMG_ARCH,
    keyFigures: ['Prophet Muhammad ﷺ', 'Tribes of Aws & Khazraj', 'Muhajirun', 'Jewish Tribes of Madinah'],
    summary: 'Shortly after arriving in Madinah, the Prophet ﷺ drafted a written covenant uniting Muslims, Jews, and diverse tribes into one civic community grounded in mutual defense, fair arbitration, and freedom of belief.',
    pullQuote: {
      text: 'To the Muslims their religion, and to the Jews their religion — each community protected in its faith and civic rights.',
      attribution: 'Paraphrase from the Charter of Madinah (Sahifat al-Madinah)',
    },
    sections: [
      {
        heading: 'Healing Generations of Division',
        paragraphs: [
          'Before Islam, the city of Yathrib had endured exhausting tribal conflicts, culminating in the Battle of Bu\'ath. Residents longed for an impartial leader whose fairness stood above old rivalries.',
          'Rather than imposing rule through force, the Prophet ﷺ convened representatives from every tribe and clan to ratify a transparent written document — Sahifat al-Madinah.',
        ],
      },
      {
        heading: 'Principles of Pluralistic Citizenship',
        paragraphs: [
          'The Charter recognized every signatory as part of one civic polity (ummah) responsible for the common peace of Madinah. It guaranteed freedom of worship, prohibited collective punishment, required equitable treatment of neighbors, and bound all parties to aid the oppressed.',
          'Disputes that could not be resolved locally were referred peacefully to impartial arbitration guided by justice rather than tribal favoritism.',
        ],
      },
    ],
    timeline: [
      { year: '622 CE', event: 'Consultation between Muslim migrants, local Arab tribes, and Jewish clans.' },
      { year: '622 CE', event: 'Drafting and ratification of Sahifat al-Madinah.' },
      { year: '622–632 CE', event: 'Civic charter shapes municipal life, charity, and mediation in Madinah.' },
    ],
    takeaways: [
      'Civic stability grows from written agreements, shared duties, and impartial justice.',
      'Protecting religious freedom and minority dignity lies at the core of early Islamic governance.',
    ],
    relatedHadithId: 'tirmidhi-1924',
  },
  {
    slug: 'treaty-of-hudaybiyyah',
    index: '04',
    title: 'The Treaty of Hudaybiyyah',
    arabicTitle: 'صلحِ حدیبیہ',
    subtitle: 'How choosing diplomacy over conflict unlocked a "clear victory" of peace and dialogue.',
    era: 'Prophetic Era',
    period: '628 CE',
    hijriDate: '6 AH',
    location: 'Al-Hudaybiyyah, outside Makkah',
    readTime: '5 min read',
    image: IMG_PRAYER,
    keyFigures: ['Prophet Muhammad ﷺ', 'Uthman ibn Affan (RA)', 'Umm Salamah (RA)', 'Suhayl ibn Amr'],
    summary: 'In the sixth year after Hijrah, Muslims traveled unarmed in pilgrimage attire hoping to visit the Kaaba. Turned back at Hudaybiyyah, the Prophet ﷺ negotiated a ten-year truce that appeared modest at first yet became a monumental turning point.',
    pullQuote: {
      text: 'Indeed, We have given you a clear victory.',
      attribution: 'Surah Al-Fath, 48:1 — Revealed upon returning from Hudaybiyyah',
    },
    sections: [
      {
        heading: 'Wisdom Over Impulse',
        paragraphs: [
          'Some companions were initially disappointed by the strict terms of the treaty, which required delaying their pilgrimage by one year. Yet the Prophet ﷺ saw far beyond the emotion of the moment.',
          'When peace replaced tension, travelers moved freely between Makkah and Madinah. People listened calmly to the message of the Quran without fear, and more individuals embraced Islam in the two peaceful years following Hudaybiyyah than in all eighteen years before it.',
        ],
      },
      {
        heading: 'The Counsel of Umm Salamah (RA)',
        paragraphs: [
          'During a delicate moment after signing the treaty, the Prophet ﷺ sought advice from his wife, Umm Salamah (RA). Her graceful, pragmatic counsel resolved the companions\' hesitation immediately, highlighting the vital role of wise female leadership in Islamic history.',
        ],
      },
    ],
    timeline: [
      { year: 'Dhu al-Qi\'dah 6 AH', event: '1,400 unarmed Muslims journey toward Makkah for Umrah.' },
      { year: '6 AH', event: 'Signing of the ten-year peace accord at Hudaybiyyah.' },
      { year: 'Return Journey', event: 'Revelation of Surah Al-Fath celebrating the treaty as a clear victory.' },
      { year: '7 AH', event: 'Muslims peacefully perform Umrah al-Qada inside Makkah.' },
    ],
    takeaways: [
      'True strength often looks like patience, diplomacy, and long-term vision.',
      'Peace opens doors of understanding that anger keeps tightly shut.',
    ],
    relatedAyah: { surahId: 48, ayahNumber: 1, label: 'Read Surah Al-Fath 48:1' },
  },
  {
    slug: 'preservation-of-the-quran',
    index: '05',
    title: 'Abu Bakr (RA) & Preservation of the Quran',
    arabicTitle: 'تدوین و حفاظتِ قرآن',
    subtitle: 'How meticulous memory and written scholarship safeguarded the exact text of the Quran for every generation.',
    era: 'Rightly Guided Caliphate',
    period: '632–651 CE',
    hijriDate: '11–30 AH',
    location: 'Madinah',
    readTime: '6 min read',
    image: IMG_MANUSCRIPT,
    keyFigures: ['Abu Bakr as-Siddiq (RA)', 'Umar ibn al-Khattab (RA)', 'Zayd ibn Thabit (RA)', 'Uthman ibn Affan (RA)'],
    summary: 'Following the passing of the Prophet ﷺ, the companions combined two unbroken pillars of preservation — hundreds of living memorizers (huffaz) and verified primary manuscripts — to compile the Quran into one bound volume (Mushaf).',
    pullQuote: {
      text: 'Indeed, it is We who sent down the Quran and indeed, We will be its guardian.',
      attribution: 'Surah Al-Hijr, 15:9',
    },
    sections: [
      {
        heading: 'Two Witnesses for Every Verse',
        paragraphs: [
          'When several memorizers were martyred during the Battle of Yamamah, Umar ibn al-Khattab (RA) urged Caliph Abu Bakr (RA) to gather all scattered written parchments into a single master codex.',
          'Appointed to lead the work, the young scribe Zayd ibn Thabit (RA) — who had memorized the entire Quran directly from the Prophet ﷺ — required every single verse to be verified by both living memory and two witnesses confirming it was written in the Prophet\'s own presence.',
        ],
      },
      {
        heading: 'The Uthmanic Standard Copies',
        paragraphs: [
          'Two decades later, as Islam spread across Persia, Egypt, and the Levant, Caliph Uthman (RA) commissioned Zayd and fellow Qurayshi scholars to prepare authoritative standard copies (Mushafs) sent to major cities alongside skilled teachers.',
          'This careful union of oral recitation and written verification ensured that a child opening a Quran anywhere on earth today reads the exact same Arabic words recited in seventh-century Madinah.',
        ],
      },
    ],
    timeline: [
      { year: '632 CE (11 AH)', event: 'Abu Bakr (RA) commissions Zayd ibn Thabit (RA) to compile the first Mushaf.' },
      { year: '634 CE (13 AH)', event: 'Master sheets entrusted to Hafsah bint Umar (RA) for safekeeping.' },
      { year: 'c. 650 CE (30 AH)', event: 'Uthman (RA) dispatches standardized copies across the Muslim world.' },
    ],
    takeaways: [
      'Scholarly rigor and verification have always honored the sacred trust of revelation.',
      'Oral memory and written documentation strengthened one another seamlessly.',
    ],
    relatedHadithId: 'bukhari-5027',
  },
  {
    slug: 'bayt-al-hikmah-house-of-wisdom',
    index: '06',
    title: 'Bayt al-Hikmah: The House of Wisdom',
    arabicTitle: 'بیت الحکمت، بغداد',
    subtitle: 'Baghdad\'s luminous library and observatory where scholars of many faiths collaborated across languages.',
    era: 'Golden Age',
    period: '8th–13th Century',
    hijriDate: '145–656 AH',
    location: 'Baghdad',
    readTime: '6 min read',
    image: IMG_LIBRARY,
    keyFigures: ['Al-Khwarizmi', 'Hunayn ibn Ishaq', 'Banu Musa Brothers', 'Caliph Al-Ma\'mun'],
    summary: 'Established in Abbasid Baghdad, the House of Wisdom flourished as one of the world\'s greatest centers of translation, astronomy, mathematics, medicine, and manuscript preservation.',
    pullQuote: {
      text: 'The ink of the scholar is more cherished than mere wealth, for knowledge endures long after empires fade.',
      attribution: 'Classical Maxim of the House of Wisdom',
    },
    sections: [
      {
        heading: 'A Library Built on Curiosity',
        paragraphs: [
          'Drawing inspiration from Quranic encouragement to observe the heavens and reflect upon creation, scholars in Baghdad translated Greek, Persian, Syriac, and Sanskrit scientific works into Arabic — not merely preserving older knowledge, but rigorously testing, correcting, and expanding it.',
          'Muslim, Christian, and Jewish translators sat side by side copying manuscripts on newly adopted paper technology, dramatically lowering the cost of books and fostering public libraries.',
        ],
      },
      {
        heading: 'Birth of Algebra & Modern Optics',
        paragraphs: [
          'Within this vibrant scholarly ecosystem, Muhammad ibn Musa al-Khwarizmi authored "Al-Jabr," giving the world both algebra and the concept of algorithms (from his Latinized name, Algoritmi).',
          'Astronomers measured the circumference of the Earth with remarkable precision, while physicians drafted structured clinical encyclopedias that taught medical students across both Asia and Europe for half a millennium.',
        ],
      },
    ],
    timeline: [
      { year: '762 CE', event: 'Foundation of Baghdad as the Round City of Peace.' },
      { year: 'c. 813–833 CE', event: 'House of Wisdom expands into a major research academy under Al-Ma\'mun.' },
      { year: 'c. 820 CE', event: 'Al-Khwarizmi writes the foundational treatise on Algebra.' },
      { year: '10th–11th CE', event: 'Legacy inspires centers of learning in Cairo, Cordoba, and Samarkand.' },
    ],
    takeaways: [
      'Openness to learning from diverse cultures enriched human civilization immensely.',
      'Curiosity about the natural world was seen as gratitude toward the Creator.',
    ],
    relatedHadithId: 'muslim-2699',
  },
  {
    slug: 'al-andalus-cordoba-learning',
    index: '07',
    title: 'Al-Andalus & the Gardens of Cordoba',
    arabicTitle: 'اندلس اور قرطبہ کی تہذیب',
    subtitle: 'When Europe\'s brightest lamps burned along stone-paved streets, libraries, and botanical courtyards in southern Spain.',
    era: 'Heritage & Architecture',
    period: '756–1492 CE',
    hijriDate: '138–897 AH',
    location: 'Cordoba & Granada, Spain',
    readTime: '6 min read',
    image: IMG_ARCH,
    keyFigures: ['Ibn Rushd (Averroes)', 'Al-Zahrawi', 'Abbas ibn Firnas', 'Fatima & Lubna of Cordoba'],
    summary: 'For centuries, Al-Andalus illuminated the western Mediterranean with illuminated manuscripts, surgical innovation, serene courtyard architecture, and public literacy unmatched in its era.',
    pullQuote: {
      text: 'The jewel of the world — illuminated by streetlamps, running water, and seventy public libraries.',
      attribution: 'Hrotsvitha of Gandersheim, 10th-century European chronicler',
    },
    sections: [
      {
        heading: 'City of Books & Quiet Beauty',
        paragraphs: [
          'By the tenth century, Cordoba boasted hundreds of bathhouses, shaded citrus gardens, paved lanes, and royal libraries housing hundreds of thousands of volumes. Female scribes and mathematicians such as Lubna of Cordoba oversaw royal archives and taught geometry.',
          'Water engineering turned dry hillsides into terraced orchards, demonstrating a graceful balance between human craft and ecological harmony.',
        ],
      },
      {
        heading: 'Medicine, Craft & Timeless Geometry',
        paragraphs: [
          'In the medical workshops of Madinat az-Zahra, physician Abu al-Qasim al-Zahrawi designed over two hundred surgical instruments and compiled "Kitab al-Tasrif," used across European universities for centuries.',
          'From the soaring double-tiered arches of the Great Mosque of Cordoba to the intricate calligraphy of the Alhambra, Andalusian builders translated spiritual stillness into stone, water, and daylight.',
        ],
      },
    ],
    timeline: [
      { year: '785 CE', event: 'Construction begins on the Great Mosque of Cordoba.' },
      { year: '936–1000 CE', event: 'Al-Zahrawi pioneers surgical science and illustrated medical manuals.' },
      { year: '1126–1198 CE', event: 'Ibn Rushd writes landmark works on philosophy, law, and medicine.' },
      { year: '13th–14th CE', event: 'Nasrid artisans craft the delicate geometric halls of the Alhambra.' },
    ],
    takeaways: [
      'Beauty, cleanliness, engineering, and literacy belong naturally together in Islamic heritage.',
      'Women scholars played indispensable roles as librarians, scribes, and teachers.',
    ],
  },
  {
    slug: 'sacred-architecture-masjid-light',
    index: '08',
    title: 'Architecture of Light & Quiet Courtyards',
    arabicTitle: 'مساجد کی معماری اور روشنی',
    subtitle: 'From the humble palm-trunk pillars of Madinah to the tranquil arches, water pools, and calligraphy of historic mosques.',
    era: 'Heritage & Architecture',
    period: '622 CE – Present',
    hijriDate: '1 AH – Present',
    location: 'Madinah, Jerusalem, Cairo & Beyond',
    readTime: '5 min read',
    image: IMG_COURTYARD,
    keyFigures: ['The Companions in Madinah', 'Mimar Sinan', 'Master Artisans of Fez & Isfahan'],
    summary: 'Islamic architecture evolved across climates and materials with one shared purpose: crafting spaces of simplicity, symmetry, natural light, and serene reflection before God.',
    pullQuote: {
      text: 'The most beloved places to Allah are the mosques.',
      attribution: 'Sahih Muslim, 671',
    },
    sections: [
      {
        heading: 'From Simplicity to Timeless Harmony',
        paragraphs: [
          'The very first structure erected in Madinah — Al-Masjid an-Nabawi — used sun-dried mud brick, palm-trunk columns, and a woven frond roof that let morning light filter softly across clean desert sand. It served simultaneously as sanctuary, school, shelter, and civic hall.',
          'As communities grew from Andalusia to Anatolia and South Asia, builders honored regional stone and timber while repeating three quiet architectural motifs: open courtyards for sky and air, geometric patterns reflecting cosmic order, and flowing Quranic calligraphy guiding the eye toward remembrance.',
        ],
      },
      {
        heading: 'Water, Sound & Acoustic Calm',
        paragraphs: [
          'Courtyard fountains provide gentle cooling before prayer and invite travelers to leave the noise of the street behind. Inside domed halls engineered by masters like Mimar Sinan, natural acoustics carry a single soft recitation to every corner without harsh echo.',
        ],
      },
    ],
    timeline: [
      { year: '622 CE', event: 'Al-Masjid an-Nabawi built with palm pillars and an open courtyard.' },
      { year: '691 CE', event: 'Dome of the Rock showcases refined octagonal geometry and calligraphy.' },
      { year: '859 CE', event: 'Fatima al-Fihri founds Al-Qarawiyyin mosque-university in Fez.' },
      { year: '1550–1575 CE', event: 'Mimar Sinan perfects luminous domed interiors in Istanbul and Edirne.' },
    ],
    takeaways: [
      'Sacred spaces need not shout; natural light, proportion, and cleanliness stir quiet awe.',
      'Across cultures, mosques united worship with learning, charity, and hospitality.',
    ],
    relatedAyah: { surahId: 24, ayahNumber: 35, label: 'Read Verse of Light 24:35' },
  },
];
