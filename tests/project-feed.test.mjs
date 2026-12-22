/**
 * Tests for the project feed: validator, fetch fallbacks, /latest, the
 * chatbot merge, the project sitemap and UTM handling. Pages rendered from
 * the feed are tested when the build output exists (run `npm run build` first;
 * `npm test` does both).
 *
 *   node --test tests/
 */
import { test, describe, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { validateFeedProject, parseFeedProject, validateFeedIndex, cleanHttpsUrl } from '../api/_lib/project-feed-schema.js';
import {
  fetchFeedJson,
  getFeedIndex,
  getFeedProject,
  getFeedProjects,
  clearFeedCache,
  feedCacheSize,
  campaignQuery,
} from '../api/_lib/project-feed.js';
import { mergeFeedProjects, knowledgeWithFeed, miniAbdullahKnowledge } from '../api/_lib/mini-abdullah-knowledge.js';
import latestHandler from '../api/latest.js';
import { buildProjectSitemap } from '../api/sitemap-projects.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fixtures = path.join(root, 'tests', 'fixtures', 'projects');
const fixture = (name) => JSON.parse(fs.readFileSync(path.join(fixtures, name), 'utf8'));
const FEED = 'https://media.m-abdullah.me/projects/';

/** fetch stand-in that serves tests/fixtures/projects as the media site. */
const fixtureFetch = (overrides = {}) => async (url) => {
  const name = String(url).startsWith(FEED) ? String(url).slice(FEED.length) : null;
  if (name in overrides) {
    const value = overrides[name];
    if (value instanceof Error) throw value;
    return new Response(typeof value === 'string' ? value : JSON.stringify(value), { status: 200 });
  }
  const file = name && path.join(fixtures, name);
  if (!file || !fs.existsSync(file)) return new Response('Not found', { status: 404 });
  return new Response(fs.readFileSync(file, 'utf8'), { status: 200 });
};

/** Minimal Vercel-style response object. */
const mockResponse = () => {
  const res = { statusCode: 200, headers: {}, body: undefined };
  res.setHeader = (k, v) => ((res.headers[k.toLowerCase()] = v), res);
  res.status = (code) => ((res.statusCode = code), res);
  res.end = (body) => ((res.body = body), res);
  res.send = (body) => ((res.body = body), res);
  res.json = (body) => ((res.body = JSON.stringify(body)), res);
  return res;
};

const realFetch = globalThis.fetch;
beforeEach(() => clearFeedCache());
afterEach(() => {
  globalThis.fetch = realFetch;
});

describe('validator: projects', () => {
  test('accepts the ab-hogi-parhai fixture and keeps only known fields', () => {
    const result = validateFeedProject({ ...fixture('ab-hogi-parhai.json'), extra: 'ignored' }, 'ab-hogi-parhai');
    assert.equal(result.ok, true, JSON.stringify(result.errors));
    const p = result.project;
    assert.equal(p.slug, 'ab-hogi-parhai');
    assert.equal(p.liveUrl, 'https://ab-hogiparhai.netlify.app/');
    assert.equal(p.sourceUrl, 'https://github.com/itxmeabdullah/abhogiparhai');
    assert.equal(p.announcedAt, '2026-12-05T09:00:00.000Z');
    assert.equal(p.features.length, 5);
    assert.ok(p.media.en.landscape && p.media.ur.vertical && p.cards.landscape);
    assert.equal('extra' in p, false);
  });

  test('is idempotent (the browser re-validates server output)', () => {
    const once = parseFeedProject(fixture('ab-hogi-parhai.json'), 'ab-hogi-parhai');
    assert.deepEqual(parseFeedProject(JSON.parse(JSON.stringify(once)), 'ab-hogi-parhai'), once);
  });

  for (const [file, reason] of [
    ['invalid-javascript-link.json', /liveUrl/],
    ['invalid-http-link.json', /sourceUrl/],
    ['invalid-foreign-media.json', /media\.en\.landscape/],
    ['invalid-missing-title.json', /displayName/],
    ['invalid-slug-mismatch.json', /does not match/],
  ]) {
    test(`rejects ${file}`, () => {
      const result = validateFeedProject(fixture(file), 'evil-project');
      assert.equal(result.ok, false);
      assert.match(result.errors.join(' '), reason);
    });
  }

  test('rejects non-objects, wrong types, bad dates, bad slugs and oversized fields', () => {
    const good = fixture('ab-hogi-parhai.json');
    assert.equal(validateFeedProject(null).ok, false);
    assert.equal(validateFeedProject([good]).ok, false);
    assert.equal(validateFeedProject({ ...good, features: 'one' }).ok, false);
    assert.equal(validateFeedProject({ ...good, stack: [1, 2] }).ok, false);
    assert.equal(validateFeedProject({ ...good, announcedAt: 'yesterday' }).ok, false);
    assert.equal(validateFeedProject({ ...good, announcedAt: '1999-01-01' }).ok, false);
    assert.equal(validateFeedProject({ ...good, slug: '../etc/passwd' }).ok, false);
    assert.equal(validateFeedProject({ ...good, slug: 'Ab-Hogi' }).ok, false);
    assert.equal(validateFeedProject({ ...good, summary: 'x'.repeat(5000) }).ok, false);
    assert.equal(validateFeedProject({ ...good, features: Array(13).fill('a') }).ok, false);
    assert.equal(validateFeedProject({ ...good, media: { en: 'https://media.m-abdullah.me/a.mp4' } }).ok, false);
    assert.equal(validateFeedProject({ ...good, cards: { landscape: 'data:image/png;base64,AAAA' } }).ok, false);
  });

  test('optional fields may be missing', () => {
    const { features, stack, liveUrl, sourceUrl, media, cards, ...required } = fixture('ab-hogi-parhai.json');
    const result = validateFeedProject(required);
    assert.equal(result.ok, true);
    assert.deepEqual(result.project.features, []);
    assert.deepEqual(result.project.media, {});
    assert.equal('liveUrl' in result.project, false);
  });

  test('hostile text stays plain text, with control and bidi characters removed', () => {
    const p = parseFeedProject(fixture('hostile-text.json'), 'hostile-text');
    assert.ok(p);
    assert.equal(p.displayName, '<img src=x onerror=alert(1)>Evil'); // escaped at render time
    assert.doesNotMatch(p.summary, /[\u0000‮]/);
  });

  test('https URL rules', () => {
    assert.equal(cleanHttpsUrl('https://example.com/a'), 'https://example.com/a');
    assert.equal(cleanHttpsUrl('http://example.com'), null);
    assert.equal(cleanHttpsUrl('javascript:alert(1)'), null);
    assert.equal(cleanHttpsUrl('https://user:pass@example.com'), null);
    assert.equal(cleanHttpsUrl('https://localhost/x'), null);
    assert.equal(cleanHttpsUrl('//example.com'), null);
    assert.equal(cleanHttpsUrl('https://media.m-abdullah.me/x.mp4', { mediaOnly: true }), 'https://media.m-abdullah.me/x.mp4');
    assert.equal(cleanHttpsUrl('https://media.m-abdullah.me.evil.com/x.mp4', { mediaOnly: true }), null);
  });
});

describe('validator: index', () => {
  test('sorts newest first and drops bad entries one by one', () => {
    const index = fixture('index.json');
    index.projects.push({ slug: 'BAD SLUG', displayName: 'x', tagline: 'y', announcedAt: '2026-12-09' });
    index.projects.push({ slug: 'no-date', displayName: 'x', tagline: 'y' });
    const result = validateFeedIndex(index);
    assert.equal(result.ok, true);
    assert.deepEqual(result.entries.map((e) => e.slug), ['ab-hogi-parhai-demo', 'ab-hogi-parhai']);
    assert.equal(result.errors.length, 2);
  });

  test('accepts a bare array, keeps the newest duplicate, rejects other shapes', () => {
    const e = { slug: 'a', displayName: 'A', tagline: 'T', announcedAt: '2026-01-01' };
    const result = validateFeedIndex([e, { ...e, tagline: 'Newer', announcedAt: '2026-02-01' }]);
    assert.equal(result.entries.length, 1);
    assert.equal(result.entries[0].tagline, 'Newer');
    assert.equal(validateFeedIndex({ items: [] }).ok, false);
    assert.equal(validateFeedIndex('[]').ok, false);
    assert.deepEqual(validateFeedIndex({ projects: [] }).entries, []);
  });
});

describe('fetch and fallbacks', () => {
  test('fetchFeedJson returns null on 404, non-JSON, oversize, network error and timeout', async () => {
    const opts = (fetchImpl) => ({ maxBytes: 100, fetchImpl });
    assert.equal(await fetchFeedJson('https://x.test/a', opts(async () => new Response('no', { status: 404 }))), null);
    assert.equal(await fetchFeedJson('https://x.test/a', opts(async () => new Response('<html>'))), null);
    assert.equal(await fetchFeedJson('https://x.test/a', opts(async () => new Response(JSON.stringify('x'.repeat(200))))), null);
    assert.equal(await fetchFeedJson('https://x.test/a', opts(async () => { throw new TypeError('offline'); })), null);
    const slow = (_url, { signal }) => new Promise((_, reject) => signal.addEventListener('abort', () => reject(signal.reason)));
    assert.equal(await fetchFeedJson('https://x.test/a', { maxBytes: 100, timeoutMs: 20, fetchImpl: slow }), null);
    assert.deepEqual(await fetchFeedJson('https://x.test/a', opts(async () => new Response('{"a":1}'))), { a: 1 });
  });

  test('getFeedProject: valid → project; missing, invalid, not JSON or bad slug → null', async () => {
    const fetchImpl = fixtureFetch({ 'evil-project.json': fixture('invalid-javascript-link.json') });
    assert.equal((await getFeedProject('ab-hogi-parhai', { fetchImpl }))?.displayName, 'Ab Hogi Parhai');
    assert.equal(await getFeedProject('does-not-exist', { fetchImpl }), null);
    assert.equal(await getFeedProject('evil-project', { fetchImpl }), null);
    assert.equal(await getFeedProject('not-json', { fetchImpl }), null);
    assert.equal(await getFeedProject('../index', { fetchImpl }), null);
    assert.equal(await getFeedProject('invalid-slug-mismatch', { fetchImpl }), null);
  });

  test('serves the last good copy when a refresh fails, and caches between calls', async () => {
    let calls = 0;
    const ok = async (url) => (calls++, fixtureFetch()(url));
    const down = async () => (calls++, new Response('down', { status: 503 }));
    const t0 = Date.now();
    assert.equal((await getFeedIndex({ fetchImpl: ok, now: t0 })).length, 2);
    assert.equal((await getFeedIndex({ fetchImpl: down, now: t0 + 1000 })).length, 2); // cached, no fetch
    assert.equal(calls, 1);
    assert.equal((await getFeedIndex({ fetchImpl: down, now: t0 + 10 * 60 * 1000 })).length, 2); // stale copy
    assert.equal(calls, 2);
  });

  test('a project taken down (404/410) is dropped, not served from the last good copy (QA T-0342 #4)', async () => {
    const t0 = Date.now();
    const slug = 'ab-hogi-parhai-demo';
    assert.ok(await getFeedProject(slug, { fetchImpl: fixtureFetch(), now: t0 }));
    for (const status of [404, 410]) {
      const gone = async () => new Response('gone', { status });
      assert.equal(await getFeedProject(slug, { fetchImpl: gone, now: t0 + 10 * 60 * 1000 }), null, String(status));
      clearFeedCache();
      assert.ok(await getFeedProject(slug, { fetchImpl: fixtureFetch(), now: t0 }));
    }
    // A 503 still serves the last good copy.
    const down = async () => new Response('down', { status: 503 });
    assert.ok(await getFeedProject(slug, { fetchImpl: down, now: t0 + 10 * 60 * 1000 }));
  });

  test('the cache stays bounded when random slugs are requested (QA T-0342 #3)', async () => {
    const missing = async () => new Response('Not found', { status: 404 });
    for (let i = 0; i < 450; i++) await getFeedProject(`random-${i}`, { fetchImpl: missing, now: 1000 + i });
    assert.ok(feedCacheSize() <= 200, `cache size ${feedCacheSize()}`);
  });

  test('getFeedIndex → null when the index is missing or the wrong shape', async () => {
    assert.equal(await getFeedIndex({ fetchImpl: async () => new Response('', { status: 404 }) }), null);
    clearFeedCache();
    assert.equal(await getFeedIndex({ fetchImpl: async () => new Response('{"nope":true}') }), null);
  });

  test('getFeedProjects validates each project and skips excluded slugs', async () => {
    const projects = await getFeedProjects({ fetchImpl: fixtureFetch(), excludeSlugs: ['ab-hogi-parhai'] });
    assert.deepEqual(projects.map((p) => p.slug), ['ab-hogi-parhai-demo']);
    clearFeedCache();
    assert.deepEqual(await getFeedProjects({ fetchImpl: async () => { throw new Error('offline'); } }), []);
  });
});

describe('/latest', () => {
  test('302 to the newest project, keeping only clean utm_source / utm_campaign', async () => {
    globalThis.fetch = fixtureFetch();
    const res = mockResponse();
    await latestHandler({ query: { utm_source: 'tiktok', utm_campaign: 'launch-dec', ref: 'x', utm_medium: 'video' } }, res);
    assert.equal(res.statusCode, 302);
    assert.equal(res.headers.location, '/projects/ab-hogi-parhai-demo?utm_source=tiktok&utm_campaign=launch-dec');
  });

  test('falls back to /projects when the index cannot be read', async () => {
    globalThis.fetch = async () => { throw new Error('offline'); };
    const res = mockResponse();
    await latestHandler({ query: { utm_source: 'x"><script>' } }, res);
    assert.equal(res.statusCode, 302);
    assert.equal(res.headers.location, '/projects');
  });

  test('campaignQuery drops unsafe values', () => {
    assert.equal(campaignQuery({ utm_source: 'linkedin', utm_campaign: 'a'.repeat(65) }), '?utm_source=linkedin');
    assert.equal(campaignQuery({ utm_source: ['ig', 'fb'] }), '?utm_source=ig');
    assert.equal(campaignQuery({}), '');
  });
});

describe('Mini Abdullah knowledge', () => {
  test('falls back to the static list when the feed is unavailable', () => {
    assert.equal(mergeFeedProjects(miniAbdullahKnowledge.projects, null), miniAbdullahKnowledge.projects);
    assert.equal(mergeFeedProjects(miniAbdullahKnowledge.projects, []), miniAbdullahKnowledge.projects);
    assert.deepEqual(knowledgeWithFeed(undefined).projects, miniAbdullahKnowledge.projects);
  });

  test('adds announced projects without duplicating ones it already knows', () => {
    const entries = validateFeedIndex(fixture('index.json')).entries;
    const merged = mergeFeedProjects(miniAbdullahKnowledge.projects, entries);
    assert.equal(merged.length, miniAbdullahKnowledge.projects.length + 1);
    const added = merged.at(-1);
    assert.equal(added.page, 'https://www.m-abdullah.me/projects/ab-hogi-parhai-demo');
    assert.equal(added.fromAnnouncementFeed, true);
    assert.equal(merged.filter((p) => p.name === 'Ab Hogi Parhai').length, 1);
  });
});

describe('project sitemap', () => {
  test('lists project URLs with dates; empty but valid when there are none', () => {
    const xml = buildProjectSitemap([{ slug: 'ab-hogi-parhai-demo', announcedAt: '2026-12-08T09:00:00.000Z' }]);
    assert.match(xml, /<loc>https:\/\/www\.m-abdullah\.me\/projects\/ab-hogi-parhai-demo<\/loc><lastmod>2026-12-08<\/lastmod>/);
    assert.match(buildProjectSitemap([]), /<urlset[^>]*>\s*<\/urlset>/);
  });
});

describe('campaign (UTM) handling', () => {
  test('reads, keeps for the visit (sessionStorage only) and adds to later page views', async () => {
    const store = new Map();
    globalThis.window = {
      location: { search: '?utm_source=tiktok&utm_campaign=ab-hogi&fbclid=zzz', pathname: '/projects/Ab-Hogi-Parhai', hostname: 'www.m-abdullah.me' },
      document: { referrer: 'https://www.tiktok.com/@someone/video/123?x=<y>' },
      sessionStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    };
    const campaign = await import('../src/lib/campaign.ts');
    campaign.rememberCampaign();
    assert.deepEqual(campaign.getCampaign(), { utm_source: 'tiktok', utm_campaign: 'ab-hogi' });
    assert.deepEqual(campaign.getAttribution(), {
      utm_source: 'tiktok',
      utm_campaign: 'ab-hogi',
      referrer: 'www.tiktok.com', // host only, never the full URL
      landing: '/projects/ab-hogi-parhai',
    });
    assert.equal(campaign.referrerHost('https://www.m-abdullah.me/about', 'www.m-abdullah.me'), undefined);
    assert.equal(campaign.referrerHost('android-app://com.linkedin', 'x'), undefined);
    assert.ok(![...store.keys()].some((k) => /cookie/i.test(k)));
    assert.equal(
      campaign.withCampaign('https://www.m-abdullah.me/contact'),
      'https://www.m-abdullah.me/contact?utm_source=tiktok&utm_campaign=ab-hogi',
    );
    assert.equal(campaign.withCampaign('https://www.m-abdullah.me/?utm_source=x'), 'https://www.m-abdullah.me/?utm_source=x');

    // Next page in the same tab: internal referrer, no utm. Everything from the first page is kept.
    globalThis.window.location.search = '';
    globalThis.window.location.pathname = '/contact';
    globalThis.window.document.referrer = 'https://www.m-abdullah.me/projects/ab-hogi-parhai';
    campaign.rememberCampaign();
    assert.deepEqual(campaign.getAttribution(), {
      utm_source: 'tiktok',
      utm_campaign: 'ab-hogi',
      referrer: 'www.tiktok.com',
      landing: '/projects/ab-hogi-parhai',
    });
    assert.deepEqual(campaign.readCampaign('?utm_source=<script>'), {});

    // Tampered storage is cleaned, not trusted.
    store.set('ma:campaign', JSON.stringify({ utm_source: '<img src=x>', referrer: 'evil.com/<x>', landing: 'javascript:1' }));
    globalThis.window.document.referrer = '';
    campaign.rememberCampaign();
    assert.deepEqual(campaign.getAttribution(), { landing: '/contact' });
    delete globalThis.window;
  });
});

describe('lead attribution in contact emails', () => {
  test('parseAttribution builds "platform / project" and drops invalid parts', async () => {
    const { parseAttribution, attributionText } = await import('../api/_lib/attribution.js');
    assert.equal(parseAttribution({ utm_source: 'linkedin', utm_campaign: 'ab-hogi-parhai' }).label, 'linkedin / ab-hogi-parhai');
    assert.equal(parseAttribution({ referrer: 'www.linkedin.com', landing: '/projects/ab-hogi-parhai' }).label, 'linkedin.com / ab-hogi-parhai');
    assert.equal(parseAttribution({ referrer: 'l.facebook.com', landing: '/' }).label, 'facebook.com');
    const hostile = parseAttribution({ utm_source: '<script>', utm_campaign: 'x'.repeat(65), referrer: 'a b', landing: '/x?<y>' });
    assert.equal(hostile, null);
    assert.equal(parseAttribution('linkedin'), null);
    assert.equal(parseAttribution(['linkedin']), null);
    assert.equal(attributionText(null), 'Source: direct / unknown');
    assert.match(attributionText(parseAttribution({ utm_source: 'linkedin', landing: '/projects/x' })), /^Source: linkedin \/ x\nLanding page: https:\/\/www\.m-abdullah\.me\/projects\/x$/);
  });

  test('email HTML shows the source and escapes every value', async () => {
    const { buildContactEmail } = await import('../api/_lib/contact-email.js');
    const html = buildContactEmail({
      name: 'Ali <b>',
      email: 'ali@example.com',
      message: 'Hi </div><script>x</script>',
      country: 'PK',
      viaChat: false,
      attribution: { label: 'linkedin / ab-hogi-parhai', referrer: 'www.linkedin.com', landing: '/projects/ab-hogi-parhai' },
    });
    assert.match(html, /<strong>linkedin \/ ab-hogi-parhai<\/strong>/);
    assert.match(html, /www\.linkedin\.com/);
    assert.doesNotMatch(html, /<script>x/);
    assert.doesNotMatch(html, /Ali <b>/);
    assert.match(buildContactEmail({ name: 'A', email: 'a@b.co', message: 'hello there', country: 'PK', viaChat: true }), /Direct \/ unknown/);
  });

  test('contact API: sends attribution, keeps the honeypot, timing check and rate limit', async () => {
    const { default: contact } = await import('../api/contact.js');
    const sent = [];
    globalThis.fetch = async (url, init) => (sent.push({ url, body: JSON.parse(init.body) }), new Response('{"id":"1"}'));
    const previousKey = process.env.RESEND_API_KEY;
    process.env.RESEND_API_KEY = 'test-key-not-real';
    const request = (body, ip) => ({ method: 'POST', headers: { 'x-real-ip': ip, 'x-vercel-ip-country': 'PK' }, body });
    const base = { name: 'Ali Khan', email: 'ali@example.com', message: 'I need an app like this one.', website: '', elapsedMs: 5000 };
    try {
      // Form with attribution.
      let res = mockResponse();
      await contact(request({ ...base, attribution: { utm_source: 'linkedin', utm_campaign: 'ab-hogi-parhai', referrer: 'www.linkedin.com', landing: '/projects/ab-hogi-parhai' } }, '10.0.0.1'), res);
      assert.equal(res.statusCode, 200);
      assert.equal(sent.length, 1);
      assert.match(sent[0].body.text, /Source: linkedin \/ ab-hogi-parhai/);
      assert.match(sent[0].body.subject, /\[linkedin \/ ab-hogi-parhai\]$/);
      assert.match(sent[0].body.html, /linkedin \/ ab-hogi-parhai/);

      // Chat "forward my message" with hostile attribution: message still sent, attribution dropped.
      res = mockResponse();
      await contact(request({ ...base, source: 'chat', attribution: { utm_source: '"><img src=x onerror=1>' } }, '10.0.0.2'), res);
      assert.equal(res.statusCode, 200);
      assert.match(sent[1].body.text, /Source: direct \/ unknown/);
      assert.doesNotMatch(sent[1].body.html, /<img src=x/);
      assert.match(sent[1].body.subject, /\(via Mini Abdullah\)$/);

      // Honeypot and too-fast submissions: "ok" but nothing sent.
      res = mockResponse();
      await contact(request({ ...base, website: 'http://spam', attribution: { utm_source: 'x' } }, '10.0.0.3'), res);
      await contact(request({ ...base, elapsedMs: 100 }, '10.0.0.3'), mockResponse());
      assert.equal(res.statusCode, 200);
      assert.equal(sent.length, 2);

      // Rate limit: 5 per hour per connection.
      const codes = [];
      for (let i = 0; i < 6; i += 1) {
        const r = mockResponse();
        await contact(request(base, '10.0.0.9'), r);
        codes.push(r.statusCode);
      }
      assert.deepEqual(codes, [200, 200, 200, 200, 200, 429]);
    } finally {
      if (previousKey === undefined) delete process.env.RESEND_API_KEY;
      else process.env.RESEND_API_KEY = previousKey;
    }
  });
});

// Needs the build output: `npm run build` first.
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
describe('pages rendered from the feed (needs build output)', { skip: !fs.existsSync(ssrEntry) && 'run npm run build first' }, () => {
  test('a hand-written case study wins over the feed', async () => {
    const { render } = await import(pathToFileURL(ssrEntry).href);
    const feed = parseFeedProject(fixture('ab-hogi-parhai.json'), 'ab-hogi-parhai');
    const { head, html } = render('/projects/ab-hogi-parhai', feed);
    assert.match(head, /<title>Ab Hogi Parhai: AI Study App \(RAG\) \| Muhammad Abdullah<\/title>/);
    assert.match(html, /Case study/);
    assert.doesNotMatch(html, /Announcement video/);
  });

  test('a feed project renders with SEO, JSON-LD, links, player, CTA and data for hydration', async () => {
    const { render } = await import(pathToFileURL(ssrEntry).href);
    const feed = parseFeedProject(fixture('ab-hogi-parhai-demo.json'), 'ab-hogi-parhai-demo');
    const { head, html, notFound } = render('/projects/ab-hogi-parhai-demo', feed);
    assert.equal(notFound, false);
    const title = head.match(/<title>([^<]*)<\/title>/)[1];
    assert.ok(title.length <= 65, title);
    const description = head.match(/<meta name="description" content="([^"]*)"/)[1];
    assert.ok(description.length <= 165);
    assert.match(head, /<link rel="canonical" href="https:\/\/www\.m-abdullah\.me\/projects\/ab-hogi-parhai-demo"/);
    const graph = JSON.parse(head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const app = graph['@graph'].find((n) => n['@type'] === 'SoftwareApplication');
    assert.equal(app.name, 'Ab Hogi Parhai (feed demo)');
    assert.equal(app.url, 'https://ab-hogiparhai.netlify.app/');
    assert.ok(graph['@graph'].some((n) => n['@type'] === 'BreadcrumbList'));
    assert.match(html, /<h1[^>]*>Ab Hogi Parhai \(feed demo\)<\/h1>/);
    assert.match(html, /href="https:\/\/ab-hogiparhai\.netlify\.app\/"/);
    assert.match(html, /href="https:\/\/github\.com\/itxmeabdullah\/abhogiparhai"/);
    assert.match(html, /aria-label="Video language"/);
    assert.match(html, /<video[^>]+src="https:\/\/media\.m-abdullah\.me\/projects\/ab-hogi-parhai-demo\/placeholder-en-landscape\.mp4"/);
    // First call to action: try the app; second: hire me.
    const tryAt = html.indexOf('Try the live app');
    const hireAt = html.indexOf('Hire me / Contact');
    assert.ok(tryAt > 0 && hireAt > tryAt, 'Try the live app comes before Hire me / Contact');
    assert.match(html, /Ask Mini Abdullah/);
    assert.match(html, /id="feed-project-data"/);
  });

  test('hostile text is escaped everywhere', async () => {
    const { render } = await import(pathToFileURL(ssrEntry).href);
    const feed = parseFeedProject(fixture('hostile-text.json'), 'hostile-text');
    const { head, html } = render('/projects/hostile-text', feed);
    const page = head + html;
    assert.doesNotMatch(page, /<img src=x/);
    assert.doesNotMatch(page, /<\/script><script>alert/);
    assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;Evil/);
  });

  test('no feed project → the normal 404', async () => {
    const { render } = await import(pathToFileURL(ssrEntry).href);
    assert.equal(render('/projects/does-not-exist', null).notFound, true);
    const other = parseFeedProject(fixture('ab-hogi-parhai-demo.json'), 'ab-hogi-parhai-demo');
    assert.equal(render('/projects/some-other-slug', other).notFound, true); // slug must match
  });

  test('project-page function: 200 for a valid project, 404 page for missing/invalid, 308 for uppercase', async () => {
    const { default: projectPage } = await import('../api/project-page.js');
    globalThis.fetch = fixtureFetch({ 'evil-project.json': fixture('invalid-http-link.json') });

    const ok = mockResponse();
    await projectPage({ method: 'GET', query: { slug: 'ab-hogi-parhai-demo' }, url: '/api/project-page?slug=ab-hogi-parhai-demo' }, ok);
    assert.equal(ok.statusCode, 200);
    assert.match(ok.body, /<div id="root" data-route="\/projects\/ab-hogi-parhai-demo">/);
    assert.match(ok.body, /<title>Ab Hogi Parhai \(feed demo\) \| Muhammad Abdullah<\/title>/);
    assert.match(ok.body, /\/assets\/index-[\w-]+\.js/);

    for (const slug of ['nope', 'evil-project', 'not-json', '..%2Fx', '']) {
      const res = mockResponse();
      await projectPage({ method: 'GET', query: { slug }, url: '/' }, res);
      assert.equal(res.statusCode, 404, slug);
      assert.match(res.body, /This page doesn’t exist/);
      assert.match(res.body, /noindex/);
    }

    // `$` patterns in feed text must reach the page literally (QA T-0342 #2).
    clearFeedCache();
    const dollar = { ...fixture('ab-hogi-parhai-demo.json'), tagline: 'Plans from $$5 $& more $\' and $` end' };
    globalThis.fetch = fixtureFetch({ 'ab-hogi-parhai-demo.json': dollar });
    const money = mockResponse();
    await projectPage({ method: 'GET', query: { slug: 'ab-hogi-parhai-demo' }, url: '/api/project-page?slug=ab-hogi-parhai-demo' }, money);
    assert.equal(money.statusCode, 200);
    assert.ok(money.body.includes('$$5'), 'keeps $$ literally');
    assert.ok(!money.body.includes('<!--app-head-->'), 'no template marker spliced back in by $&');
    assert.equal(money.body.split('<div id="root"').length, 2, 'root div appears once');
    globalThis.fetch = fixtureFetch({ 'evil-project.json': fixture('invalid-http-link.json') });

    const upper = mockResponse();
    await projectPage({ method: 'GET', query: { slug: 'Ab-Hogi-Parhai-Demo', utm_source: 'x' }, url: '/api/project-page?slug=Ab-Hogi-Parhai-Demo&utm_source=x' }, upper);
    assert.equal(upper.statusCode, 308);
    assert.equal(upper.headers.location, '/projects/ab-hogi-parhai-demo?utm_source=x');
  });
});
