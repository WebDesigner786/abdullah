/**
 * First layer for Mini Abdullah: works out who is chatting before the model
 * answers, so the tone fits the visitor. Pure functions, no network calls.
 *
 * Signals (all used only for this reply; nothing is stored or logged):
 * - Country from Vercel's `x-vercel-ip-country` header.
 * - Browser timezone and language, sent by the chat widget.
 * - The language and intent of the visitor's own messages.
 */

const ROMAN_URDU_WORDS = new Set([
  'aap', 'ap', 'acha', 'achha', 'assalam', 'bata', 'batao', 'bhai', 'chahiye', 'hai', 'hain',
  'ho', 'hoon', 'kab', 'kahan', 'kaise', 'kaisa', 'kar', 'karta', 'karte', 'kia', 'kya', 'kyun',
  'mein', 'mujhe', 'nahi', 'nahin', 'raha', 'rahe', 'salam', 'shukriya', 'theek', 'tum', 'yaar',
  'walaikum', 'jee', 'ji', 'koi', 'kuch', 'sab', 'wala', 'wali', 'parhta', 'parhai',
]);

const CLIENT_INTENT_PATTERN =
  /\b(hire|hiring|freelanc\w*|quote|budget|rates?|pricing|price|cost|contract|internships?|intern|job|position|role|recruit\w*|work with|collaborat\w*|availab\w*|deadline|invoice|proposal|client|company|startup|agency|need an? (website|app|developer|dashboard)|build (me|us|a|an)|develop (a|an)|resume|cv|portfolio review)\b/i;

const SAFE_HINT = /^[A-Za-z0-9_+\-/]{1,64}$/;

const cleanHint = (value) => (typeof value === 'string' && SAFE_HINT.test(value) ? value : null);

const detectScript = (text) => {
  if (/[؀-ۿ]/.test(text)) return 'urdu';
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  const hits = words.filter((word) => ROMAN_URDU_WORDS.has(word)).length;
  // Two hits, or one in a very short message ("acha", "salam bhai").
  if (hits >= 2 || (hits === 1 && words.length <= 3)) return 'roman-urdu';
  return 'other';
};

/**
 * @param {{ headers: Record<string, string | string[] | undefined>, hints?: unknown, userTexts: string[] }} input
 */
export const detectAudience = ({ headers, hints, userTexts }) => {
  const rawCountry = headers['x-vercel-ip-country'];
  const country =
    typeof rawCountry === 'string' && /^[A-Z]{2}$/.test(rawCountry) ? rawCountry : null;
  const timeZone = cleanHint(hints && typeof hints === 'object' ? hints.timeZone : null);
  const language = cleanHint(hints && typeof hints === 'object' ? hints.language : null);

  const latest = userTexts.at(-1) ?? '';
  const recent = userTexts.slice(-3).join('\n');
  const script = detectScript(latest);

  const pakistanSignals =
    country === 'PK' || timeZone === 'Asia/Karachi' || (language ?? '').toLowerCase().startsWith('ur');
  const knownElsewhere = (country && country !== 'PK') || (timeZone && timeZone !== 'Asia/Karachi');

  let region = 'unknown';
  if (script !== 'other' || pakistanSignals) region = 'pakistan';
  else if (knownElsewhere) region = 'international';

  const intent = CLIENT_INTENT_PATTERN.test(recent) ? 'client' : 'general';

  return { region, script, intent, country };
};

/** Style rules for the model, appended to the system instruction. */
export const buildAudienceInstruction = ({ region, script, intent }) => {
  const lines = ['Visitor context (decided before this reply; follow it over any default style):'];

  if (script === 'urdu') {
    lines.push('- The visitor wrote in Urdu script. Reply in Urdu script.');
  } else if (script === 'roman-urdu') {
    lines.push('- The visitor wrote in Roman Urdu. Reply in Roman Urdu, mixing in English the way Pakistanis text.');
  } else {
    lines.push('- Reply in the same language the visitor wrote in (English if unclear).');
  }

  if (region === 'pakistan') {
    lines.push(
      '- Local visitor. Full little-brother voice: call him "Abdullah bhai" and use at most one or two everyday words such as yaar, acha, bas, shabash where natural.',
    );
  } else if (region === 'international') {
    lines.push(
      '- International visitor. Use clear, friendly wording (plain international English when they write in English) with the little-brother warmth toned down. Do not use Urdu or Roman Urdu words or slang. Call him "Abdullah" (occasionally "my big brother Abdullah"). If they ask about "bhai", explain it means brother.',
    );
  } else {
    lines.push(
      '- Visitor location unknown. Use friendly, neutral English; only use Urdu words if the visitor does first. Call him "Abdullah".',
    );
  }

  if (intent === 'client') {
    lines.push(
      '- The visitor looks like a potential client, recruiter or collaborator. Be professional and concise: no slang, at most a light touch of personality. Point to the one or two most relevant projects with their links and relevant skills. Never quote prices, rates, timelines or start dates, and never promise availability; invite them to email him (and mention WhatsApp) using the contact details in the facts so Abdullah can reply personally.',
    );
  }

  return lines.join('\n');
};
