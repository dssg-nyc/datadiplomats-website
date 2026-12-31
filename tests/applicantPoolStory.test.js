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

test('applicant story closing ends on the funder appeal and links the Give page', () => {
  const source = read('../src/data/applicantStory.js');
  assert.ok(source.includes("closingTitle: 'Fund What Comes Next'"));
  assert.ok(source.includes('Endowments and funders can help build that capacity now.'));
  assert.ok(source.includes('Learn how to give at the Data Diplomats Give page'));
  assert.ok(source.includes("href: SRC.give"));
  assert.ok(source.includes("give: 'https://www.datadiplomats.org/give'"));
  assert.doesNotMatch(source, /record year|guarantee|starting a local chapter|chapter chairs/i);
});

test('affiliation motivation counts match the independently checked two-group split', () => {
  const split = JSON.parse(read('../src/data/applicantAffiliationMotivations.json'));
  assert.deepEqual(split.scope, { college: 75, company: 36, none: 15, other: 4, both: 3, mixed_uncertain: 1 });
  assert.equal(Object.values(split.scope).reduce((n, value) => n + value, 0), data.periods[1].people);
  assert.deepEqual(split.themes.map(({ counts }) => counts), [[55, 22], [54, 16], [41, 10], [31, 6], [23, 6]]);
  assert.ok(split.themes.every(({ counts }) => counts.every((count, g) => count >= 5 && count <= [75, 36][g])));
});

test('production artifacts link the applicant story and the same report download path', { skip: !existsSync('dist/impact-stories/index.html') }, () => {
  const story = read(`../dist${APPLICANT_STORY}index.html`);
  const index = read('../dist/impact-stories/index.html');
  const report = read('../dist/impact-report/2026/index.html');
  const sitemap = read('../dist/sitemap.xml');
  assert.ok(story.includes(`rel="canonical" href="${SITE_URL}${APPLICANT_STORY}"`));
  assert.ok(story.includes('See chart data'));
  assert.ok(story.includes('Our Applicant Pool More Than Tripled In a Year'));
  assert.ok(index.includes('Our Applicant Pool More Than Tripled In a Year'));
  assert.equal((story.match(/class="applicant-chapter-viz"/g) || []).length, 8);
  assert.ok(story.includes('Read the applicant’s words'));
  assert.ok(story.includes('whether they were currently employed'));
  assert.ok(story.includes('27% used language about responsible or accessible AI'));
  assert.doesNotMatch(story, /surged from negligible|cross-border momentum promises/i);
  assert.ok(story.includes('Applicant data story carousel'));
  assert.ok(story.includes('One nonprofit’s application forms are hardly a global census.'));
  assert.ok(story.includes('Fund What Comes Next'));
  assert.ok(story.includes('href="https://www.datadiplomats.org/give"'));
  assert.ok(story.includes('Endowments and funders can help build that capacity now.'));
  assert.ok(!story.includes('Make the first step easier'));
  assert.ok(story.includes('impact-applicant-mobile-back'));
  assert.ok(story.includes('impact-article-applicant'));
  assert.equal((story.match(/aria-roledescription="slide"/g) || []).length, 10);
  assert.ok(story.includes('Estimated locations'));
  assert.ok(story.includes('2027 cohort only.'));
  assert.ok(!story.includes('The 2026 form did not ask this question'));
  assert.ok(!story.includes('does not necessarily mean someone was looking for work'));
  assert.ok(story.includes('Self-reported affiliations.'));
  assert.ok(!story.includes('Browse all affiliations'));
  assert.ok(!story.includes('One circle per organization.'));
  assert.equal((story.match(/class="ar-pack-mark"/g) || []).length, 208);
  assert.ok(story.includes('Universities &amp; education'));
  assert.ok(story.includes('Companies &amp; workplaces'));
  assert.ok(story.includes('Four ambitions in 134 answers'));
  assert.ok(story.includes('10 of 10: In their words'));
  assert.ok(story.includes('Join the movement'));
  assert.ok(story.includes('9 of 10: Goals by affiliation'));
  assert.equal((story.match(/class="ar-plot ar-sankey"/g) || []).length, 2);
  assert.ok(story.includes('Not charted:'));
  assert.ok(story.includes('41/75'));
  assert.ok(story.includes('16/36'));
  assert.ok(story.includes('A 2027 cohort applicant on building community trust.'));
  assert.equal((story.match(/class="ar-voice"/g) || []).length, 1);
  assert.ok(story.includes('class="ar-voices"'));
  assert.ok(!story.includes('ar-plot ar-voices'));
  assert.ok(story.indexOf('Applicant data story carousel') < story.indexOf('Wealth And Demand, And a Pool That Grew From 37 To 134'));
  assert.ok(story.includes('Request for Tech Grant'));
  assert.ok(!story.includes('applicant-story-editorial-preview'));
  assert.ok(story.includes('Data Diplomats application questionnaires'));
  assert.ok(story.includes('/impact-report/2026/data-diplomats-2026-impact-report.pdf'));
  assert.ok(index.includes(`href="${APPLICANT_STORY}"`));
  assert.ok(report.includes(`href="${APPLICANT_STORY}"`));
  assert.ok(sitemap.includes(`<loc>${SITE_URL}${APPLICANT_STORY}</loc>`));
});
