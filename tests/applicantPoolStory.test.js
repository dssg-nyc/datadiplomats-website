import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { APPLICANT_STORY, SITE_URL } from '../src/data/impactRoutes.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const data = JSON.parse(read('../src/data/applicantPool2026.json'));

test('applicant story aggregates reconcile and its small motivation count stays suppressed', () => {
  const [prior, current] = data.periods;
  assert.equal(prior.people, 37);
  assert.equal(current.people, 134);
  assert.equal(current.responses - current.people, 4);
  assert.equal(current.metro + current.outside + current.metroUnclear, current.people);
  assert.equal(data.chapter.outside, current.outside);
  assert.ok(data.chapter.yes + data.chapter.possible <= data.chapter.outside);
  assert.equal(data.countries.answered + data.countries.missing, current.people);
  assert.equal(data.countries.usOnly + data.countries.nonUsOnly + data.countries.multi, data.countries.answered);
  assert.equal(data.employment.no + data.employment.yes + data.employment.unclear, current.people);
  assert.equal(data.trajectory.at(-1)[2], current.people);
  assert.equal(data.trajectory.find(([d]) => d === 31)[1], prior.people);
  assert.equal(data.themes.at(-1).counts[0], null);
  assert.doesNotMatch(JSON.stringify(data), /docs\.google\.com|[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
});

test('production artifacts link the applicant story and the same report download path', { skip: !existsSync('dist/impact-stories/index.html') }, () => {
  const story = read(`../dist${APPLICANT_STORY}index.html`);
  const index = read('../dist/impact-stories/index.html');
  const report = read('../dist/impact-report/2026/index.html');
  const sitemap = read('../dist/sitemap.xml');
  assert.ok(story.includes(`rel="canonical" href="${SITE_URL}${APPLICANT_STORY}"`));
  assert.ok(story.includes('See chart data'));
  assert.ok(story.includes(data.title));
  assert.ok(story.includes('Applicant data story carousel'));
  assert.equal((story.match(/aria-roledescription="slide"/g) || []).length, 9);
  assert.ok(story.includes('Estimated locations'));
  assert.ok(story.includes('The 2026 form did not ask this question'));
  assert.ok(story.includes('Self-reported affiliations.'));
  assert.ok(!story.includes('Browse all affiliations'));
  assert.ok(!story.includes('One circle per organization.'));
  assert.equal((story.match(/class="ar-pack-mark"/g) || []).length, 104);
  assert.ok(story.includes('Universities &amp; education'));
  assert.ok(story.includes('Companies &amp; workplaces'));
  assert.ok(story.includes('Four ambitions in 134 answers'));
  assert.ok(story.includes('9 of 9: In their words'));
  assert.ok(story.includes('Join the movement'));
  assert.ok(story.includes('A 2027 cohort applicant on building community trust.'));
  assert.equal((story.match(/class="ar-voice"/g) || []).length, 1);
  assert.ok(story.indexOf('Applicant data story carousel') < story.indexOf('A bigger pool, near and far'));
  assert.ok(story.includes('Request pro bono help'));
  assert.ok(!story.includes('applicant-story-editorial-preview'));
  assert.ok(story.includes('Data Diplomats application questionnaires'));
  assert.ok(story.includes('/impact-report/2026/data-diplomats-2026-impact-report.pdf'));
  assert.ok(index.includes(`href="${APPLICANT_STORY}"`));
  assert.ok(report.includes(`href="${APPLICANT_STORY}"`));
  assert.ok(sitemap.includes(`<loc>${SITE_URL}${APPLICANT_STORY}</loc>`));
});
