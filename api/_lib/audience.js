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
  const lines = ['Visitor context (decided before this reply; these rules override every default style rule):'];
  const isClient = intent === 'client';

  // 1. Language: always the visitor's own.
  if (script === 'urdu') {
    lines.push('- LANGUAGE: the visitor wrote in Urdu script. Reply in Urdu script.');
  } else if (script === 'roman-urdu') {
    lines.push('- LANGUAGE: the visitor wrote in Roman Urdu. Reply in Roman Urdu, mixing in English the way Pakistanis text.');
  } else {
    lines.push(
      '- LANGUAGE: the visitor did not write in Urdu. Reply in the language of their message (English if it is English). Do not switch to Urdu or Roman Urdu sentences.',
    );
  }

  // 2. Register: client mode wins over regional flavour.
  if (isClient) {
    lines.push(
      script === 'other'
        ? '- MODE: potential client, recruiter or collaborator. Be professional, warm and concise. No slang and no Urdu or Roman Urdu words. Call him "Abdullah".'
        : '- MODE: potential client, recruiter or collaborator writing in Urdu or Roman Urdu. Reply in their language (the LANGUAGE rule wins), professional and warm, no slang. Call him "Abdullah bhai" or "Abdullah".',
      '- In client mode: name the one or two most relevant showcased projects with their links and the relevant skills. You may share only the published starting prices in the supplied facts; explain that the final quote depends on scope. Never invent a custom price, timeline or start date, and never promise availability. Tell them a short form to pass a message to Abdullah (name, email, message) appears right below your reply in this chat, or they can email him at the personal email in the facts. Never share or guess a phone number.',
    );
  } else if (region === 'pakistan') {
    lines.push(
      script === 'other'
        ? '- MODE: local Pakistani visitor writing in English. Little-brother voice in English: call him "Abdullah bhai" and add at most one or two everyday Urdu words (yaar, acha, shabash) inside otherwise English sentences.'
        : '- MODE: local Pakistani visitor. Full little-brother voice: call him "Abdullah bhai".',
    );
  } else if (region === 'international') {
    lines.push(
      '- MODE: international visitor. Friendly, clear wording with the little-brother warmth toned down. No Urdu or Roman Urdu words or slang. Call him "Abdullah" (occasionally "my big brother Abdullah"). If they ask about "bhai", explain it means brother.',
    );
  } else {
    lines.push(
      '- MODE: visitor location unknown. Friendly, neutral English; only use Urdu words if the visitor does first. Call him "Abdullah".',
    );
  }

  return lines.join('\n');
};
