import { Link } from 'react-router-dom';
import Seo from './Seo';
import PageIntro from './PageIntro';
import siteProperties from '../data/siteproperties.json';
import './Research.css';

// The interactive study is offline while its dataset is rebuilt from primary
// sources (see research/audit in the Evolution-of-Human-Skills repo). When it
// relaunches, restore the rewrite in vercel.json and link it from this card.

const ERAS = [
  { n: 'I', name: 'Steam & Mechanization', years: '1760–1840' },
  { n: 'II', name: 'Electricity & Mass Production', years: '1870–1914' },
  { n: 'III', name: 'Computing & Automation', years: '1969–2000s' },
  { n: 'IV', name: 'AI & Cyber-Physical Systems', years: '2017–today' },
];

const REBUILD = [
  {
    title: 'Every number sourced',
    body: 'Occupation counts from U.S. census records back to 1850 and today\'s labor statistics, with each figure linked to where it came from.',
  },
  {
    title: 'Estimates labeled as estimates',
    body: 'Where the historical record is thin, we show whose estimate it is and how it was made.',
  },
  {
    title: 'A guided story, then the data',
    body: 'A scroll-through narrative across four industrial revolutions, followed by tools to explore any occupation yourself.',
  },
];

const Research = () => (
  <div className="research-page">
    <Seo
      title="Data Science Research for Social Good | Data Diplomats"
      description="Interactive data science research on technology, work and the communities they reshape."
      type="website"
      name="Research"
    />

    <PageIntro eyebrow="Research" title={<>Data science research you can <em>explore.</em></>}>
      Interactive studies on technology, work and the communities they reshape. Each one puts the
      data in your hands. Work with data? <Link to="/volunteer">Volunteer with us.</Link>
    </PageIntro>

    <section className="research-lab" id="vitruvian-lab" aria-labelledby="vitruvian-lab-title">
      <h2 className="display-heading" id="vitruvian-lab-title">Vitruvian Lab</h2>
      <p>Computational social science lab</p>
    </section>

    <section className="research-feature" aria-labelledby="ehs-title">
      <article className="study-card">
        <div className="study-visual" aria-hidden="true">
          <div className="study-visual-inner">
            <span className="study-visual-kicker">Interactive study</span>
            <ol className="study-eras">
              {ERAS.map((era) => (
                <li key={era.n}>
                  <span className="study-era-n">{era.n}</span>
                  <span className="study-era-name">{era.name}</span>
                  <span className="study-era-years">{era.years}</span>
                </li>
              ))}
            </ol>
            <span className="study-visual-cta">In development</span>
          </div>
        </div>

        <div className="study-body">
          <p className="eyebrow">Coming soon</p>
          <h2 className="display-heading" id="ehs-title">Evolution of Human Skills</h2>
          <p className="study-lede">
            How four industrial revolutions removed, changed and created human work, and
            what AI changes this time. We are rebuilding this study from primary data so
            that every figure you see can be traced to its source.
          </p>

          <ul className="study-findings">
            {REBUILD.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>

          <div className="study-actions">
            <a
              className="button"
              href={siteProperties.socialProfiles.substack}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get notified when it launches
            </a>
          </div>
        </div>
      </article>
    </section>

    <section className="page-cta-row">
      <p className="research-follow">New studies land on our Substack first.</p>
      <a
        className="button secondary"
        href={siteProperties.socialProfiles.substack}
        target="_blank"
        rel="noopener noreferrer"
      >
        Follow us on Substack
      </a>
    </section>
  </div>
);

export default Research;
