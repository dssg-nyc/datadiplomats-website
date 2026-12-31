import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { IMPACT_INDEX, SITE_URL, impactStoryPath } from '../src/data/impactRoutes.js';
import { recordImpactStoryClick } from '../src/tracking/impactStoryClick.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const { stories } = JSON.parse(read('../src/data/impactnarratives.json'));

test('impact stories have unique clean URLs, article copy, and local images', () => {
  assert.ok(stories.some(({ slug }) => slug === 'kavi-empower'));
  const seen = new Set();
  for (const { slug, title, description, body, image } of stories) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!seen.has(slug), `duplicate slug ${slug}`);
    seen.add(slug);
    assert.ok(title && description && body.length > 0);
    assert.ok(body.some(({ type }) => type === 'heading'));
    assert.ok(!JSON.stringify(body).includes('medium.com'));
    assert.equal(impactStoryPath(slug), `${IMPACT_INDEX}${slug}/`);
    for (const img of [image, ...body.filter(b => b.type === 'figure').map(b => b.src)].filter(Boolean)) {
      assert.match(img, /^\/images\/impact\//);
      assert.ok(existsSync(new URL(`../public${img}`, import.meta.url)));
    }
  }
});

test('CTA events go to GA4 only with analytics consent, sending only story and destination', () => {
  const calls = [];
  const valid = {
    slug: 'kavi-empower', destination: 'form', consent: { analytics: true },
    measurementId: 'G-TEST', tag: (...args) => calls.push(args),
  };
  for (const overrides of [
    { consent: null }, { consent: { analytics: false, advertising: true } },
    { measurementId: undefined }, { tag: null }, { slug: 'bad slug' }, { destination: 'email' },
  ]) assert.equal(recordImpactStoryClick({ ...valid, ...overrides }), false);
  assert.equal(recordImpactStoryClick(valid), true);
  assert.equal(recordImpactStoryClick({ ...valid, destination: 'appointment' }), true);
  assert.deepEqual(calls, [
    ['event', 'impact_story_cta_click', { send_to: 'G-TEST', story_slug: 'kavi-empower', cta_destination: 'form' }],
    ['event', 'impact_story_cta_click', { send_to: 'G-TEST', story_slug: 'kavi-empower', cta_destination: 'appointment' }],
  ]);
});

test('production build emits indexable article HTML and sitemap entries', { skip: !existsSync('dist/impact-stories/index.html') }, () => {
  const sitemap = read('../dist/sitemap.xml');
  for (const path of [IMPACT_INDEX, ...stories.map(({ slug }) => impactStoryPath(slug))]) {
    const html = read(`../dist${path}index.html`);
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL}${path}"`));
    assert.equal((html.match(/<meta (?:data-rh="true" )?name="description"/g) || []).length, 1);
    assert.ok(html.includes('<div id="root" data-impact-static><div'));
    assert.ok(html.includes('<h1'));
    assert.ok(sitemap.includes(`<loc>${SITE_URL}${path}</loc>`));
    if (path !== IMPACT_INDEX) assert.ok(html.includes('Request for Tech Grant') && html.includes('BreadcrumbList'));
  }
});
