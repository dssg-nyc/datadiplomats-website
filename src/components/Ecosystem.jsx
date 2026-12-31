import Venn from './Venn';
import './Ecosystem.css';

const WORDS = {
  biz: { lines: ['Social', 'Entrepreneurship'], tag: 'Business' },
  eng: { lines: ['Human-Centered', 'AI'], tag: 'Engineering' },
  sci: { lines: ['Computational', 'Social Science'], tag: 'Science' },
};

const CALLS = {
  biz: ['Ventures that solve', 'community issues'],
  eng: ['Technology designed', 'with and for people'],
  civic: ['Civic tech built', 'for nonprofits'],
  gtm: ['Go to market', 'impact analysis'],
  policy: ['AI policy on', 'socioeconomics'],
  sci: ['Evidence on work, wages and opportunity;', 'graduates join think tanks', 'and research institutes'],
};

// The three-discipline diagram, directly under the Home hero.
const Ecosystem = () => (
  <section className="home-block academy-preview" aria-labelledby="academy-preview-title">
    <div className="home-wrap academy-preview-wrap">
      <div className="academy-preview-copy">
        <p className="eyebrow">The fellowship at a glance</p>
        <h2 className="display-heading" id="academy-preview-title">Data Diplomats Ecosystem</h2>
        <p>Science, innovation and engineering: three ways to tackle a community problem.</p>
        <dl>
          <div><dt>Social entrepreneurship</dt><dd>Start with a problem a community wants to solve.</dd></div>
          <div><dt>Human-centered AI</dt><dd>Build technology with the people who will use it.</dd></div>
          <div><dt>Computational social science and policy research</dt><dd>Use evidence to understand what changed and who benefited.</dd></div>
        </dl>
      </div>
      <div className="academy-preview-player">
        <Venn
          label="Three overlapping disciplines: Social Entrepreneurship (Business), Human-Centered AI (Engineering), and Computational Social Science (Science). Outside callouts point to the circles and their overlaps."
          words={WORDS}
          calls={CALLS}
        />
      </div>
    </div>
  </section>
);

export default Ecosystem;
