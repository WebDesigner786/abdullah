/**
 * Collects public repositories from every configured GitHub account, checks
 * their deployments, scores them on quality signals and returns only the ones
 * worth showcasing, best first.
 *
 * With GITHUB_TOKEN set, one GraphQL query per account supplies README size
 * and commit counts. Without it, the public REST API is used and the score
 * relies on the signals available in the repository list.
 */
import {
  GITHUB_ACCOUNTS,
  PINNED_REPOSITORIES,
  REPOSITORY_WEBSITE_OVERRIDES,
  getGitHubHeaders,
  isHiddenRepository,
} from './github.js';

/** Repositories scoring below this are not shown at all. */
export const MIN_SHOWCASE_SCORE = 40;

const LIVE_CHECK_TIMEOUT_MS = 6000;

// Names that usually mean coursework, practice or scaffolding rather than a project.
const LOW_EFFORT_NAME_PATTERN =
  /(^|[-_\s.])(lab\d*|labs|assignment\d*|homework|hw\d*|practice|exercise|tutorial|learning|hello|test|demo|sample|example|starter|template|boilerplate|playground|scratch|config|dotfiles|my-?fastn-?project|react-example)([-_\s.]|\d|$)/i;

const LIST_QUERY = `
query ($login: String!) {
  user(login: $login) {
    repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER, orderBy: {field: PUSHED_AT, direction: DESC}) {
      nodes {
        name
        nameWithOwner
        url
        description
        homepageUrl
        isFork
        isArchived
        isEmpty
        stargazerCount
        forkCount
        diskUsage
        pushedAt
        createdAt
        primaryLanguage { name }
        repositoryTopics(first: 10) { nodes { topic { name } } }
        defaultBranchRef { target { ... on Commit { history { totalCount } } } }
        readmeUpper: object(expression: "HEAD:README.md") { ... on Blob { byteSize } }
        readmeLower: object(expression: "HEAD:readme.md") { ... on Blob { byteSize } }
      }
    }
  }
}`;

const fromGraphQL = (node) => ({
  owner: node.nameWithOwner.split('/')[0],
  name: node.name,
  fullName: node.nameWithOwner,
  url: node.url,
  description: node.description,
  homepage: node.homepageUrl || null,
  language: node.primaryLanguage?.name ?? null,
  topics: node.repositoryTopics?.nodes?.map((n) => n.topic.name) ?? [],
  fork: node.isFork,
  archived: node.isArchived,
  empty: node.isEmpty,
  stars: node.stargazerCount,
  forks: node.forkCount,
  sizeKb: node.diskUsage ?? 0,
  pushedAt: node.pushedAt,
  createdAt: node.createdAt,
  commits: node.defaultBranchRef?.target?.history?.totalCount ?? null,
  readmeBytes: node.readmeUpper?.byteSize ?? node.readmeLower?.byteSize ?? 0,
  detailed: true,
});

const fromREST = (repo) => ({
  owner: repo.owner?.login ?? repo.full_name.split('/')[0],
  name: repo.name,
  fullName: repo.full_name,
  url: repo.html_url,
  description: repo.description,
  homepage: repo.homepage || null,
  language: repo.language,
  topics: Array.isArray(repo.topics) ? repo.topics : [],
  fork: repo.fork,
  archived: repo.archived,
  empty: repo.size === 0,
  stars: repo.stargazers_count ?? 0,
  forks: repo.forks_count ?? 0,
  sizeKb: repo.size ?? 0,
  pushedAt: repo.pushed_at,
  createdAt: repo.created_at,
  commits: null,
  readmeBytes: null,
  detailed: false,
});

/** Commit count from the last page number of a per_page=1 commit listing. */
const fetchCommitCount = async (fullName) => {
  const response = await fetch(`https://api.github.com/repos/${fullName}/commits?per_page=1`, {
    headers: getGitHubHeaders(),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) return null;
  const lastPage = response.headers.get('link')?.match(/[?&]page=(\d+)>; rel="last"/);
  if (lastPage) return Number(lastPage[1]);
  const commits = await response.json().catch(() => null);
  return Array.isArray(commits) ? commits.length : null;
};

const fetchReadmeBytes = async (fullName) => {
  const response = await fetch(`https://api.github.com/repos/${fullName}/readme`, {
    headers: getGitHubHeaders(),
    signal: AbortSignal.timeout(8000),
  });
  if (response.status === 404) return 0;
  if (!response.ok) return null;
  const readme = await response.json().catch(() => null);
  return typeof readme?.size === 'number' ? readme.size : null;
};

/**
 * REST mode lacks README and commit data in the repository list. Fill it in
 * for repositories that could plausibly qualify (2 small requests each), so
 * the ranking matches the GraphQL path. Failures leave the fields null.
 */
const addRestDetails = async (repositories) => {
  const plausible = repositories.filter(
    (repo) => !repo.detailed && repo.language && repo.sizeKb >= 30 && !LOW_EFFORT_NAME_PATTERN.test(repo.name),
  );
  await Promise.all(
    plausible.map(async (repo) => {
      const [readmeBytes, commits] = await Promise.all([
        fetchReadmeBytes(repo.fullName).catch(() => null),
        fetchCommitCount(repo.fullName).catch(() => null),
      ]);
      repo.readmeBytes = readmeBytes;
      repo.commits = commits;
    }),
  );
};

const fetchAccountRepositories = async (login) => {
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { ...getGitHubHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: LIST_QUERY, variables: { login } }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json().catch(() => null);
    const nodes = result?.data?.user?.repositories?.nodes;
    if (response.ok && Array.isArray(nodes)) return nodes.map(fromGraphQL);
    console.error(`GraphQL repository query for ${login} failed; using REST.`, result?.errors ?? response.status);
  }

  const response = await fetch(
    `https://api.github.com/users/${login}/repos?per_page=100&type=owner&sort=pushed`,
    { headers: getGitHubHeaders(), signal: AbortSignal.timeout(8000) },
  );
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status} for ${login}.`);
  const repositories = await response.json();
  if (!Array.isArray(repositories)) throw new Error(`Unexpected GitHub response for ${login}.`);
  return repositories.map(fromREST);
};

const normalizeUrl = (value) => {
  if (!value) return null;
  try {
    const url = new URL(value.includes('://') ? value : `https://${value}`);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (url.username || url.password) return null;
    // A link back to a GitHub profile or repository is not a deployment.
    if (url.hostname.toLowerCase() === 'github.com') return null;
    return url.toString();
  } catch {
    return null;
  }
};

/** True when the deployment answers with a successful page. */
const checkLive = async (url) => {
  const attempt = (method) =>
    fetch(url, {
      method,
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PortfolioLinkCheck/1.0)' },
      signal: AbortSignal.timeout(LIVE_CHECK_TIMEOUT_MS),
    });
  try {
    let response = await attempt('HEAD');
    // Some hosts reject HEAD; confirm with GET before calling it broken.
    if (response.status === 405 || response.status === 403 || response.status === 501) {
      response = await attempt('GET');
    }
    return response.status < 400;
  } catch {
    return false;
  }
};

const daysSince = (date) => (Date.now() - Date.parse(date)) / 86_400_000;

/**
 * Scores a repository. Returns the score plus the reasons, which are logged
 * so the ranking can be tuned without guessing.
 */
export const scoreRepository = (repo) => {
  const reasons = [];
  let score = 0;
  const add = (points, reason) => {
    if (points !== 0) {
      score += points;
      reasons.push(`${points > 0 ? '+' : ''}${points} ${reason}`);
    }
  };

  if (repo.liveUrl) add(30, 'working deployment');
  else if (repo.homepage && repo.homepageBroken) add(-10, 'deployment link broken');

  if (repo.readmeBytes !== null) {
    if (repo.readmeBytes >= 4000) add(20, 'detailed README');
    else if (repo.readmeBytes >= 1200) add(12, 'README');
    else if (repo.readmeBytes > 0) add(2, 'short README');
    else add(-12, 'no README');
  }

  if (repo.commits !== null) {
    if (repo.commits >= 50) add(20, `${repo.commits} commits`);
    else if (repo.commits >= 15) add(14, `${repo.commits} commits`);
    else if (repo.commits >= 5) add(7, `${repo.commits} commits`);
    else if (repo.commits <= 2) add(-10, `only ${repo.commits} commit(s)`);
  }

  if (repo.sizeKb >= 1000) add(10, 'substantial codebase');
  else if (repo.sizeKb >= 200) add(6, 'moderate codebase');
  else if (repo.sizeKb < 30) add(-10, 'very small codebase');

  if (repo.description && repo.description.trim().length >= 20) add(8, 'description');
  else add(-4, 'no description');

  add(Math.min(repo.topics.length * 2, 6), 'topics');
  add(Math.min(repo.stars * 5, 15), 'stars');
  add(Math.min(repo.forks * 3, 9), 'forks');

  if (repo.language) add(5, `${repo.language}`);
  else add(-15, 'no detectable language');

  const age = daysSince(repo.pushedAt);
  if (age <= 90) add(8, 'active in last 3 months');
  else if (age <= 365) add(4, 'active this year');

  if (LOW_EFFORT_NAME_PATTERN.test(repo.name)) add(-30, 'coursework/practice/scaffold name');
  if (repo.archived) add(-15, 'archived');

  return { score, reasons };
};

/** Lower-cased name with separators removed, for spotting duplicates like sky-pulse/SkyPulse. */
const dedupeKey = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '');

export const getShowcaseRepositories = async ({ includeRejected = false } = {}) => {
  const accountResults = await Promise.allSettled(GITHUB_ACCOUNTS.map(fetchAccountRepositories));
  const all = [];
  accountResults.forEach((result, index) => {
    if (result.status === 'fulfilled') all.push(...result.value);
    else console.error(`Could not load repositories for ${GITHUB_ACCOUNTS[index]}.`, result.reason);
  });
  if (all.length === 0) throw new Error('No GitHub account could be loaded.');

  const candidates = all.filter((repo) => !repo.fork && !repo.empty && !isHiddenRepository(repo));
  await addRestDetails(candidates);

  // Check every listed deployment in parallel.
  await Promise.all(
    candidates.map(async (repo) => {
      const override = Object.entries(REPOSITORY_WEBSITE_OVERRIDES).find(
        ([fullName]) => fullName.toLowerCase() === repo.fullName.toLowerCase(),
      )?.[1];
      const url = normalizeUrl(override ?? repo.homepage);
      repo.homepage = url;
      if (!url) return;
      const live = await checkLive(url);
      repo.liveUrl = live ? url : null;
      repo.homepageBroken = !live;
    }),
  );

  const pinned = PINNED_REPOSITORIES.map((name) => name.toLowerCase());
  const scored = candidates.map((repo) => {
    const { score, reasons } = scoreRepository(repo);
    const pinIndex = pinned.indexOf(repo.fullName.toLowerCase());
    return { ...repo, score, reasons, pinIndex };
  });

  // Keep only the best of near-duplicate names.
  const best = new Map();
  for (const repo of scored) {
    const key = dedupeKey(repo.name);
    const current = best.get(key);
    if (!current || repo.score > current.score) best.set(key, repo);
  }

  const ranked = [...best.values()].sort((a, b) => {
    const pinA = a.pinIndex === -1 ? Infinity : a.pinIndex;
    const pinB = b.pinIndex === -1 ? Infinity : b.pinIndex;
    return pinA - pinB || b.score - a.score || Date.parse(b.pushedAt) - Date.parse(a.pushedAt);
  });

  const showcase = ranked.filter((repo) => repo.pinIndex !== -1 || repo.score >= MIN_SHOWCASE_SCORE);
  if (!includeRejected) return showcase;

  const shown = new Set(showcase.map((repo) => repo.fullName));
  return {
    showcase,
    rejected: scored.filter((repo) => !shown.has(repo.fullName)).sort((a, b) => b.score - a.score),
  };
};
