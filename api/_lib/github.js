/** Primary account (profile links, chat facts). */
export const GITHUB_USERNAME = 'WebDesigner786';

/** Every account whose public repositories can appear in the portfolio. */
export const GITHUB_ACCOUNTS = ['WebDesigner786', 'itxmeabdullah'];

/**
 * Optional: "owner/name" entries always shown first, in this order, regardless
 * of score. Leave empty to rank purely on quality signals.
 */
export const PINNED_REPOSITORIES = [];

/** Never shown or described: tests, profile config, superseded copies. "owner/name" or bare name. */
export const HIDDEN_REPOSITORIES = [
  'WebDesigner786/autopilot-live-test',
  'WebDesigner786/WebDesigner786',
  'itxmeabdullah/itxmeabdullah',
  // The source of this portfolio; visitors are already looking at it.
  'WebDesigner786/abdullah',
  // Older copy of Ab Hogi Parhai; the live version is itxmeabdullah/abhogiparhai.
  'WebDesigner786/ab-hogi-parhai',
  // Earlier, separate FinDost attempt; the demoed app is tehsaad/Fin-Dost_AI.
  'WebDesigner786/findost-ai',
  // Still in development in its own workflow; not ready to showcase yet.
  'WebDesigner786/social-autopilot',
];

/** Deployments not recorded in a repository's GitHub "Website" field. "owner/name" -> URL. */
export const REPOSITORY_WEBSITE_OVERRIDES = {
  'WebDesigner786/nust-concordia-app': 'https://nust-concordia.vercel.app/',
  'itxmeabdullah/thesisCraft': 'https://thesiscraftos.netlify.app/',
  'itxmeabdullah/neon-gravity-dash': 'https://neongravitydash.netlify.app/',
  'itxmeabdullah/abhogiparhai': 'https://ab-hogiparhai.netlify.app/',
};

const THROWAWAY_DESCRIPTION_PATTERN = /(throwaway|temporary test|test repo(sitory)?)/i;

const isAllowedOwner = (owner) =>
  GITHUB_ACCOUNTS.some((account) => account.toLowerCase() === String(owner).toLowerCase());

export const findAccount = (owner) =>
  GITHUB_ACCOUNTS.find((account) => account.toLowerCase() === String(owner ?? '').toLowerCase()) ?? null;

/** Accepts REST objects, GraphQL-normalized objects ({ owner, name }) or { full_name }. */
export const isHiddenRepository = (repository) => {
  const name = String(repository?.name ?? '');
  const owner = String(
    repository?.owner?.login ?? repository?.owner ?? String(repository?.full_name ?? '').split('/')[0],
  );
  const fullName = `${owner}/${name}`.toLowerCase();
  if (HIDDEN_REPOSITORIES.some((h) => h.toLowerCase() === fullName || h.toLowerCase() === name.toLowerCase())) {
    return true;
  }
  // A repository named after its owner is a GitHub profile README.
  if (name.toLowerCase() === owner.toLowerCase()) return true;
  const description = repository?.description;
  return typeof description === 'string' && THROWAWAY_DESCRIPTION_PATTERN.test(description);
};

export const isListedRepository = (repository) =>
  Boolean(repository) &&
  !repository.fork &&
  !repository.private &&
  isAllowedOwner(repository.owner?.login ?? repository.owner ?? GITHUB_USERNAME) &&
  !isHiddenRepository(repository);

/**
 * Headers for GitHub REST requests. An optional GITHUB_TOKEN (a fine-grained
 * token with no extra permissions is enough for public data) raises the
 * unauthenticated limit of 60 requests/hour, which is shared by every
 * function on the same outbound IP.
 */
export const getGitHubHeaders = (accept = 'application/vnd.github+json') => {
  const headers = {
    Accept: accept,
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'Muhammad-Abdullah-Portfolio',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
};

export const GEMINI_MODEL = 'gemini-3.5-flash-lite';

/** Extracts the text of the first Gemini candidate, or null. */
export const getGeminiText = (result) => {
  const text = result?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? '')
    .join(' ')
    .trim();
  return typeof text === 'string' && text.length > 0 ? text : null;
};
