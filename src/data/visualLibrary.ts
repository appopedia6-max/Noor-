import plateBrainHormones from '../assets/images/plate_brain_hormones_1798866932366.jpg';
import plateCosmosIron from '../assets/images/plate_cosmos_iron_1798866934046.jpg';
import plateOceanBarrier from '../assets/images/plate_ocean_barrier_1798866933443.jpg';
import plateSleepNight from '../assets/images/plate_sleep_night_1798866933775.jpg';
import plateBotanicalHealing from '../assets/images/plate_botanical_healing_1798866933779.jpg';
import plateHeartSerenity from '../assets/images/plate_heart_serenity_1798866933523.jpg';
import quranManuscript from '../assets/images/card_quran_manuscript_1798709348398.jpg';
import prayerSanctuary from '../assets/images/card_prayer_serenity_1798709350520.jpg';
import historyHeritage from '../assets/images/card_history_architecture_1798709350234.jpg';
import celestialDome from '../assets/images/daily_celestial_dome_1798861005102.jpg';
import sanctuaryDawn from '../assets/images/daily_sanctuary_dawn_1798861005313.jpg';
import desertDusk from '../assets/images/studio_bg_desert_dusk_1798718038112.jpg';
import marbleArch from '../assets/images/studio_bg_marble_arch_1798718036495.jpg';
import goldLanterns from '../assets/images/studio_bg_gold_lanterns_1798718038234.jpg';
import plateDnaCreation from '../assets/images/plate_dna_creation_1798870600063.jpg';
import plateEyeOptics from '../assets/images/plate_eye_optics_1798870600380.jpg';
import plateMountainRoots from '../assets/images/plate_mountain_roots_1798870601853.jpg';
import plateRainCycle from '../assets/images/plate_rain_cycle_1798870600709.jpg';
import plateHeartVessels from '../assets/images/plate_heart_vessels_1798870601062.jpg';
import plateAstronomyAstrolabe from '../assets/images/plate_astronomy_astrolabe_1798870601280.jpg';

export interface VisualPlate {
  id: string;
  src: string;
  alt: string;
  defaultCaption: string;
  category: 'Science' | 'Body & Mind' | 'Cosmos' | 'Quran & Sunnah' | 'Heritage';
}

export const VISUAL_PLATES: Record<string, VisualPlate> = {
  brain_hormones: {
    id: 'brain_hormones',
    src: plateBrainHormones,
    alt: 'Human brain neural pathways illustrating prefrontal cortex and reward circuitry',
    defaultCaption: 'Neural pathways connecting self-control in the prefrontal cortex with the reward circuit',
    category: 'Body & Mind',
  },
  cosmos_iron: {
    id: 'cosmos_iron',
    src: plateCosmosIron,
    alt: 'Supernova nebula forging heavy elements such as iron across deep space',
    defaultCaption: 'Heavy elements like iron are forged inside stellar explosions across the cosmos',
    category: 'Cosmos',
  },
  ocean_barrier: {
    id: 'ocean_barrier',
    src: plateOceanBarrier,
    alt: 'Aerial view of two ocean currents meeting with a visible natural boundary',
    defaultCaption: 'Distinct water masses meet while preserving differences in temperature and salinity',
    category: 'Science',
  },
  sleep_night: {
    id: 'sleep_night',
    src: plateSleepNight,
    alt: 'Quiet pre-dawn sanctuary window overlooking a crescent moon and starry sky',
    defaultCaption: 'Night stillness aligns circadian rhythms, melatonin recovery, and quiet contemplation',
    category: 'Body & Mind',
  },
  botanical_healing: {
    id: 'botanical_healing',
    src: plateBotanicalHealing,
    alt: 'Golden honey, fresh olive branch leaves, and black cumin seeds on limestone',
    defaultCaption: 'Natural whole foods highlighted across classical traditions and nutritional science',
    category: 'Science',
  },
  heart_serenity: {
    id: 'heart_serenity',
    src: plateHeartSerenity,
    alt: 'Calm courtyard reflecting pool with concentric golden ripples at dawn',
    defaultCaption: 'Slow breathing, stillness, and reflection settle the autonomic nervous system',
    category: 'Body & Mind',
  },
  quran_manuscript: {
    id: 'quran_manuscript',
    src: quranManuscript,
    alt: 'Classic illuminated Quran manuscript resting on a quiet study surface',
    defaultCaption: 'Preserved scriptural heritage read with translation and thoughtful reflection',
    category: 'Quran & Sunnah',
  },
  prayer_sanctuary: {
    id: 'prayer_sanctuary',
    src: prayerSanctuary,
    alt: 'Peaceful mosque prayer sanctuary washed in soft natural light',
    defaultCaption: 'Structured daily prayer creates moments of calm posture, pause, and focus',
    category: 'Quran & Sunnah',
  },
  history_heritage: {
    id: 'history_heritage',
    src: historyHeritage,
    alt: 'Timeless Islamic architectural courtyard reflecting centuries of scholarship',
    defaultCaption: 'A scholarly heritage that united observation, astronomy, medicine, and faith',
    category: 'Heritage',
  },
  celestial_dome: {
    id: 'celestial_dome',
    src: celestialDome,
    alt: 'Architectural dome beneath a serene night sky filled with soft stars',
    defaultCaption: 'Observing the night sky inspired centuries of wonder and astronomical discovery',
    category: 'Cosmos',
  },
  sanctuary_dawn: {
    id: 'sanctuary_dawn',
    src: sanctuaryDawn,
    alt: 'Warm golden morning sunlight illuminating a peaceful courtyard',
    defaultCaption: 'Morning light resets the biological clock and anchors daily intention',
    category: 'Quran & Sunnah',
  },
  desert_dusk: {
    id: 'desert_dusk',
    src: desertDusk,
    alt: 'Tranquil desert horizon bathed in soft dusk light',
    defaultCaption: 'Patience, solitude, and perseverance along timeless desert horizons',
    category: 'Heritage',
  },
  marble_arch: {
    id: 'marble_arch',
    src: marbleArch,
    alt: 'Symmetrical marble arches symbolizing clarity, balance, and dignity',
    defaultCaption: 'Proportion, restraint, and balance reflected in architecture and character',
    category: 'Heritage',
  },
  gold_lanterns: {
    id: 'gold_lanterns',
    src: goldLanterns,
    alt: 'Warm golden lanterns glowing softly in twilight',
    defaultCaption: 'Gentle light representing hope, forgiveness, and compassionate guidance',
    category: 'Quran & Sunnah',
  },
  dna_creation: {
    id: 'dna_creation',
    src: plateDnaCreation,
    alt: 'Luminous DNA double helix illustrating precision in human creation and genetics',
    defaultCaption: 'The molecular code inside every cell reflects extraordinary biological precision',
    category: 'Body & Mind',
  },
  eye_optics: {
    id: 'eye_optics',
    src: plateEyeOptics,
    alt: 'Light refracting through a glass prism beside a stylized iris celebrating optics and vision',
    defaultCaption: 'Light, refraction, and human vision — foundations of optics pioneered by Ibn al-Haytham',
    category: 'Science',
  },
  mountain_roots: {
    id: 'mountain_roots',
    src: plateMountainRoots,
    alt: 'Majestic layered mountain peaks rising through misty valleys at golden dawn',
    defaultCaption: 'Deep geological strata and mountain peaks stabilizing Earth’s living landscapes',
    category: 'Science',
  },
  rain_cycle: {
    id: 'rain_cycle',
    src: plateRainCycle,
    alt: 'Silver-blue rain clouds gathering over calm ocean water with golden sunbeams',
    defaultCaption: 'Evaporation, condensation, and rainfall sustaining ecosystems across the planet',
    category: 'Science',
  },
  heart_vessels: {
    id: 'heart_vessels',
    src: plateHeartVessels,
    alt: 'Glowing branching vascular pathways representing healthy heart rhythm and circulation',
    defaultCaption: 'Steady heart rhythm and blood circulation mirror emotional balance and nervous-system calm',
    category: 'Body & Mind',
  },
  astronomy_astrolabe: {
    id: 'astronomy_astrolabe',
    src: plateAstronomyAstrolabe,
    alt: 'Antique brass Islamic astrolabe beside an open scientific notebook under twilight sky',
    defaultCaption: 'Precision astrolabes and notebooks from the Golden Age of Islamic astronomy',
    category: 'Heritage',
  },
};

const PLATE_ALIASES: Record<string, string> = {
  brain: 'brain_hormones',
  dopamine: 'brain_hormones',
  hormone: 'brain_hormones',
  hormones: 'brain_hormones',
  mind: 'brain_hormones',
  cosmos: 'cosmos_iron',
  iron: 'cosmos_iron',
  space: 'cosmos_iron',
  galaxy: 'cosmos_iron',
  universe: 'cosmos_iron',
  star: 'cosmos_iron',
  stars: 'cosmos_iron',
  ocean: 'ocean_barrier',
  sea: 'ocean_barrier',
  water: 'ocean_barrier',
  rain: 'ocean_barrier',
  sleep: 'sleep_night',
  night: 'sleep_night',
  moon: 'sleep_night',
  tahajjud: 'sleep_night',
  honey: 'botanical_healing',
  olive: 'botanical_healing',
  healing: 'botanical_healing',
  food: 'botanical_healing',
  fasting: 'botanical_healing',
  heart: 'heart_serenity',
  calm: 'heart_serenity',
  peace: 'heart_serenity',
  serenity: 'heart_serenity',
  quran: 'quran_manuscript',
  book: 'quran_manuscript',
  manuscript: 'quran_manuscript',
  prayer: 'prayer_sanctuary',
  mosque: 'prayer_sanctuary',
  masjid: 'prayer_sanctuary',
  namaz: 'prayer_sanctuary',
  salah: 'prayer_sanctuary',
  history: 'history_heritage',
  heritage: 'history_heritage',
  dome: 'celestial_dome',
  dawn: 'sanctuary_dawn',
  sunrise: 'sanctuary_dawn',
  fajr: 'sanctuary_dawn',
  morning: 'sanctuary_dawn',
  desert: 'desert_dusk',
  sunset: 'desert_dusk',
  arch: 'marble_arch',
  lantern: 'gold_lanterns',
  lanterns: 'gold_lanterns',
  light: 'gold_lanterns',
  dna: 'dna_creation',
  genetics: 'dna_creation',
  cell: 'dna_creation',
  biology: 'dna_creation',
  creation: 'dna_creation',
  eye: 'eye_optics',
  optics: 'eye_optics',
  vision: 'eye_optics',
  prism: 'eye_optics',
  haytham: 'eye_optics',
  mountain: 'mountain_roots',
  mountains: 'mountain_roots',
  geology: 'mountain_roots',
  pahar: 'mountain_roots',
  cloud: 'rain_cycle',
  clouds: 'rain_cycle',
  barish: 'rain_cycle',
  weather: 'rain_cycle',
  circulation: 'heart_vessels',
  blood: 'heart_vessels',
  pulse: 'heart_vessels',
  heartbeat: 'heart_vessels',
  cardiac: 'heart_vessels',
  astrolabe: 'astronomy_astrolabe',
  astronomy: 'astronomy_astrolabe',
  science: 'astronomy_astrolabe',
};

const ALL_PLATE_IDS = Object.keys(VISUAL_PLATES);

export function getVisualPlate(id: string): VisualPlate | null {
  const normalized = id.trim().toLowerCase().replace(/[\s-]+/g, '_').replace(/[^a-z0-9_]/g, '');
  if (VISUAL_PLATES[normalized]) return VISUAL_PLATES[normalized];
  const alias = PLATE_ALIASES[normalized];
  if (alias && VISUAL_PLATES[alias]) return VISUAL_PLATES[alias];
  for (const key of Object.keys(PLATE_ALIASES)) {
    if (normalized.includes(key)) {
      return VISUAL_PLATES[PLATE_ALIASES[key]] ?? null;
    }
  }
  return null;
}

/**
 * Returns the requested plate if unused in this chat, or rotates to the closest
 * unused plate in the same category (then any unused plate) so the chat never
 * keeps showing the same image over and over.
 */
export function pickUniqueVisualPlate(id: string, usedIds: Set<string>): VisualPlate | null {
  const preferred = getVisualPlate(id);
  if (preferred && !usedIds.has(preferred.id)) {
    usedIds.add(preferred.id);
    return preferred;
  }

  // Try unused plates in the same category first
  if (preferred) {
    const sameCategory = ALL_PLATE_IDS.filter(
      (pid) => VISUAL_PLATES[pid].category === preferred.category && !usedIds.has(pid)
    );
    if (sameCategory.length > 0) {
      const next = VISUAL_PLATES[sameCategory[0]];
      usedIds.add(next.id);
      return next;
    }
  }

  // Fallback to any unused plate
  const anyUnused = ALL_PLATE_IDS.filter((pid) => !usedIds.has(pid));
  if (anyUnused.length > 0) {
    const next = VISUAL_PLATES[anyUnused[0]];
    usedIds.add(next.id);
    return next;
  }

  return preferred ?? VISUAL_PLATES.heart_serenity;
}

/**
 * Fallback helper: picks a single tasteful plate based on topic keywords
 * only when a long assistant reply didn't include any inline [[IMAGE:...]] marker.
 */
export function inferFallbackPlate(text: string): VisualPlate | null {
  const lower = text.toLowerCase();
  if (/(dopamine|hormone|brain|dimag|cortisol|serotonin|porn|addict|aadat|craving|habit|prefrontal)/.test(lower)) {
    return VISUAL_PLATES.brain_hormones;
  }
  if (/(iron|loha|supernova|galaxy|universe|star|cosmos|big bang|hadid|space|astronomy)/.test(lower)) {
    return VISUAL_PLATES.cosmos_iron;
  }
  if (/(ocean|samandar|sea|water|barrier|salt|fresh|rahman|wave|rain)/.test(lower)) {
    return VISUAL_PLATES.ocean_barrier;
  }
  if (/(sleep|neend|tahajjud|melatonin|insomnia|night|circadian|dream|raat)/.test(lower)) {
    return VISUAL_PLATES.sleep_night;
  }
  if (/(honey|shehad|olive|zaitoon|black seed|kalonji|healing|fasting|roza|nutrition|food|gut)/.test(lower)) {
    return VISUAL_PLATES.botanical_healing;
  }
  if (/(anxiety|stress|gussa|anger|calm|sukoon|dhikr|zikr|heart|dil|peace|nervous|breathe)/.test(lower)) {
    return VISUAL_PLATES.heart_serenity;
  }
  if (/(prophet|nabi|history|tarikh|golden age|civilization|scholar|ibn sina)/.test(lower)) {
    return VISUAL_PLATES.history_heritage;
  }
  if (/(namaz|salah|prayer|sujood|fajr|wudu)/.test(lower)) {
    return VISUAL_PLATES.prayer_sanctuary;
  }
  return null;
}
