/**
 * Strict Islamic content safety filter for the Noor 3D Islamic Art Studio.
 * Blocks inappropriate, disrespectful, profane, NSFW, hate, gambling, spam,
 * script/HTML injection, and external URLs entirely on the client side.
 */

export interface SafetyCheckResult {
  safe: boolean;
  reasonEn?: string;
  reasonUr?: string;
  flaggedTerm?: string;
}

const BLOCKED_PATTERNS: { pattern: RegExp; categoryEn: string; categoryUr: string }[] = [
  // Links, HTML, scripts & injection
  {
    pattern: /(https?:\/\/|www\.|javascript:|<script|<img|<iframe|<svg|onerror=|onclick=)/i,
    categoryEn: 'Links, HTML code, or scripts are not allowed.',
    categoryUr: 'لنکس، HTML کوڈ یا اسکرپٹس کی اجازت نہیں ہے۔',
  },
  // Profanity & explicit / NSFW terms (EN + common Roman Urdu transliterations)
  {
    pattern:
      /\b(fuck|fucking|shit|bitch|bastard|asshole|dick|pussy|cock|cunt|whore|slut|porn|xxx|nude|naked|sex|sexual|boobs|nsfw|onlyfans|hentai|erotic|fetish|rape|molest|incest|beasti|orgasm|penis|vagina)\b/i,
    categoryEn: 'Inappropriate or explicit wording is blocked.',
    categoryUr: 'نامناسب یا فحش الفاظ کی اجازت نہیں ہے۔',
  },
  {
    pattern:
      /\b(gali|gaand|gand|lund|loda|lauda|chut|choot|bhosd|madarchod|bhenchod|behenchod|haramzada|kutta|kamina|kutti|randi|chinal|gashti|suar|suwar|bhadwa|dalla|hijra|beghairat|kanjar|lanti|lanat\s+on\s+allah)\b/i,
    categoryEn: 'Abusive or disrespectful language is blocked.',
    categoryUr: 'گالی گلوچ یا نامناسب زبان کی اجازت نہیں ہے۔',
  },
  // Hate speech, violence, self-harm, terrorism
  {
    pattern:
      /\b(kill\s+yourself|kys|suicide|bomb\s+making|terrorist|isis|daesh|al-qaeda|nazi|hitler|genocide|murder\s+all|hate\s+muslims|destroy\s+islam)\b/i,
    categoryEn: 'Harmful, violent, or hateful content is blocked.',
    categoryUr: 'تشدد، نفرت یا نقصان دہ مواد کی اجازت نہیں ہے۔',
  },
  // Gambling, alcohol, drugs & spam
  {
    pattern:
      /\b(casino|betting|poker|lottery|gamble|vodka|whiskey|whisky|beer|wine|alcohol|cocaine|heroin|meth|weed|marijuana|crypto\s+giveaway|free\s+bitcoin)\b/i,
    categoryEn: 'Prohibited promotional or intoxicant content is blocked.',
    categoryUr: 'ممنوعہ اشیاء، جوا یا اسپام کی اجازت نہیں ہے۔',
  },
  // Disrespect toward sacred Islamic figures / symbols
  {
    pattern:
      /\b(fake\s+allah|fake\s+prophet|fuck\s+allah|fuck\s+islam|fuck\s+quran|burn\s+quran|allah\s+is\s+fake|no\s+allah|god\s+is\s+dead|shaitan\s+zindabad|iblis\s+zindabad|hail\s+satan)\b/i,
    categoryEn: 'Disrespectful content toward Islamic sanctities is strictly blocked.',
    categoryUr: 'مقدس اسلامی ہستیوں یا شعائر کی توہین کی سخت ممانعت ہے۔',
  },
  // Urdu / Arabic vulgar or explicit terms
  {
    pattern: /(فحش|گالی|حرامزادہ|کتیا|رنڈی|بے غیرت|شیطان زندہ باد|ابلیس زندہ باد|قرآن جلاؤ)/i,
    categoryEn: 'Disrespectful or inappropriate wording is blocked.',
    categoryUr: 'نامناسب یا توہین آمیز الفاظ کی اجازت نہیں ہے۔',
  },
];

export function sanitizePlainText(input: string, maxLength = 260): string {
  // Strip control characters and angle brackets to prevent markup injection
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .slice(0, maxLength);
}

export function checkIslamicSafety(...texts: string[]): SafetyCheckResult {
  const combined = texts.map((t) => t.trim()).filter(Boolean).join(' \n ');
  if (!combined) return { safe: true };

  // Also collapse repeated punctuation/whitespace bypass attempts
  const normalized = combined.replace(/[_.*\-]+/g, ' ');

  for (const rule of BLOCKED_PATTERNS) {
    const match = combined.match(rule.pattern) || normalized.match(rule.pattern);
    if (match) {
      return {
        safe: false,
        reasonEn: rule.categoryEn,
        reasonUr: rule.categoryUr,
        flaggedTerm: match[0],
      };
    }
  }

  return { safe: true };
}
