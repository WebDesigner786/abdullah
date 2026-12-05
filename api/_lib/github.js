export const GITHUB_USERNAME = 'WebDesigner786';

/** Repositories that are never shown or described (tests, profile config). */
export const HIDDEN_REPOSITORIES = ['autopilot-live-test', 'webdesigner786'];
const THROWAWAY_DESCRIPTION_PATTERN = /\b(throwaway|temporary test|test repo(sitory)?)\b/i;

export const isListedRepository = (repository) =>
  Boolean(repository) &&
  !repository.fork &&
  !repository.private &&
  !HIDDEN_REPOSITORIES.includes(String(repository.name).toLowerCase()) &&
  !(typeof repository.description === 'string' && THROWAWAY_DESCRIPTION_PATTERN.test(repository.description));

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
