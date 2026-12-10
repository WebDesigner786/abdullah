/**
 * Uptime check for m-abdullah.me and every live project it links to.
 * Run by .github/workflows/uptime.yml on a schedule; also runnable locally:
 *
 *   node scripts/uptime-check.mjs
 *
 * Writes a Markdown report to $REPORT_FILE (if set) and exits 1 when anything is down.
 * It never sends a real contact email and never calls the chatbot's AI:
 * the API checks use requests the endpoints reject on purpose.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { PROJECTS } = await import(pathToFileURL(path.join(root, 'src', 'content', 'projects.ts')).href);
const SITE = 'https://www.m-abdullah.me';

const checks = [
  ...['/', '/about', '/projects', '/services', '/cv', '/contact', '/sitemap.xml', '/llms.txt', '/muhammad-abdullah-cv.pdf'].map((p) => ({
    group: 'Portfolio', name: p, url: SITE + p, expect: [200],
  })),
  ...PROJECTS.map((p) => ({ group: 'Portfolio', name: `/projects/${p.slug}`, url: `${SITE}/projects/${p.slug}`, expect: [200] })),
  { group: 'API', name: 'GitHub repos feed', url: `${SITE}/api/repositories`, expect: [200], json: true },
  // Invalid payloads: rejected before anything is sent or any AI call is made.
  { group: 'API', name: 'Contact form endpoint', url: `${SITE}/api/contact`, method: 'POST', body: { name: 'x', email: 'bad', message: 'short', elapsedMs: 9000 }, expect: [400] },
  { group: 'API', name: 'Project activity endpoint', url: `${SITE}/api/project-activity?repo=WebDesigner786/signalmend`, expect: [200], json: true },
  { group: 'API', name: 'Mini Abdullah chat endpoint', url: `${SITE}/api/chat`, method: 'GET', expect: [405] },
  ...PROJECTS.filter((p) => p.liveUrl).map((p) => ({ group: 'Live projects', name: p.name, url: p.liveUrl, expect: [200] })),
];

const run = async (check) => {
  const started = Date.now();
  try {
    const response = await fetch(check.url, {
      method: check.method || 'GET',
      headers: { 'User-Agent': 'm-abdullah.me uptime check', ...(check.body ? { 'Content-Type': 'application/json' } : {}) },
      body: check.body ? JSON.stringify(check.body) : undefined,
      redirect: 'follow',
      signal: AbortSignal.timeout(20000),
    });
    const text = await response.text();
    let problem = check.expect.includes(response.status) ? null : `HTTP ${response.status} (expected ${check.expect.join('/')})`;
    if (!problem && check.json) {
      try { JSON.parse(text); } catch { problem = 'response is not JSON'; }
    }
    if (!problem && check.expect.includes(200) && text.trim().length < 50) problem = 'empty page';
    return { ...check, ok: !problem, problem, ms: Date.now() - started };
  } catch (error) {
    return { ...check, ok: false, problem: error.name === 'TimeoutError' ? 'timed out after 20s' : error.message, ms: Date.now() - started };
  }
};

// One retry after 20s for failures, so a single cold start or blip doesn't raise an alarm.
let results = await Promise.all(checks.map(run));
if (results.some((r) => !r.ok)) {
  await new Promise((resolve) => setTimeout(resolve, 20000));
  results = await Promise.all(results.map((r) => (r.ok ? r : run(r))));
}

const down = results.filter((r) => !r.ok);
const report = [
  down.length ? `**${down.length} of ${results.length} checks failing.**` : `All ${results.length} checks passing.`,
  '',
  '| | Check | Result | Time |',
  '|---|---|---|---|',
  ...results.map((r) => `| ${r.ok ? '✅' : '❌'} | ${r.group}: [${r.name}](${r.url}) | ${r.ok ? 'OK' : r.problem} | ${r.ms} ms |`),
  '',
  `Checked ${new Date().toISOString().replace('T', ' ').slice(0, 16)} UTC by \`scripts/uptime-check.mjs\`.`,
].join('\n');

console.log(report);
if (process.env.REPORT_FILE) fs.writeFileSync(process.env.REPORT_FILE, report);
process.exitCode = down.length ? 1 : 0;
