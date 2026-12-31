import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import './ImpactStories.css';
import Seo from './Seo';
import PropTypes from 'prop-types';
import narratives from '../data/impactnarratives.json';
import tools from '../data/impactstories.json';
import siteProperties from '../data/siteproperties.json';
import applicantStory from '../data/applicantStory';

import { APPLICANT_STORY, IMPACT_INDEX, SITE_URL, impactStoryPath } from '../data/impactRoutes';
const TINTS = ['blue', 'orange', 'green'];

// The annual report is its own static page, so it links with a plain <a>.
const REPORT = { path: '/impact-report/2026/', title: 'Built With Communities' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/impact-stories/`,
      url: `${SITE_URL}/impact-stories/`,
      name: 'Impact Stories - Data Diplomats for Nonprofits',
      description:
        'Nonprofit impact stories: pro bono AI and data projects built with New York nonprofits, with the problem, the build, the outcome so far and what comes next.',
      isPartOf: { '@type': 'WebSite', name: 'Data Diplomats for Nonprofits', url: `${SITE_URL}/` },
      publisher: { '@type': 'Organization', name: 'Data Diplomats for Nonprofits, Inc.', url: `${SITE_URL}/` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [{ name: applicantStory.title, url: `${SITE_URL}${APPLICANT_STORY}` }, { name: REPORT.title, url: `${SITE_URL}${REPORT.path}` }, ...narratives.stories.map((story) => ({
          name: story.title,
          url: `${SITE_URL}${impactStoryPath(story.slug)}`,
        }))].map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: narratives.faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

const imageFormat = {
  'families-for-safe-streets': { width: 1400, height: 1050 },
  'nourishai-queens': { width: 1400, height: 781 },
};

function StoryCover({ story }) {
  if (story.slug === 'kavi-empower') return (
    <figure className="weekend-cover weekend-map">
      <img src="/impact-report/2026/empower-resource-map.webp" width="1280" height="400" alt="EMPOWER resource map with pins across New York City" loading="lazy" />
      <figcaption>OpenFreeMap · © OpenMapTiles · Data from OpenStreetMap</figcaption>
    </figure>
  );
  if (!story.image) return <div className="weekend-cover weekend-cover-pending">Image forthcoming</div>;
  const size = imageFormat[story.slug];
  return <figure className="weekend-cover"><img src={story.image} alt={story.imageAlt} width={size?.width} height={size?.height} loading="lazy" /></figure>;
}
StoryCover.propTypes = {
  story: PropTypes.shape({ slug: PropTypes.string.isRequired, image: PropTypes.string, imageAlt: PropTypes.string }).isRequired,
};

const ImpactStories = () => (
  <main className="impact-page impact-weekend">
    <Seo
      title="Impact Stories and Data Journalism | Data Diplomats"
      description="Data journalism about nonprofit projects built with data science and AI."
      type="website"
      canonicalPath={IMPACT_INDEX}
      name="Impact Stories"
      image={`${SITE_URL}/images/impact/stop-super-speeders.webp`}
    />
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
    </Helmet>

    <div className="weekend-paper">
      <header className="weekend-masthead">
        <h1>The Data Diplomat</h1>
        <p className="weekend-tagline">Impact stories for social good</p>
      </header>
      <nav className="weekend-folio" aria-label="Impact Stories edition">
        <span>Front page</span>
        <a href="/impact-report/2026/">2026 Impact Report <span aria-hidden="true">↗</span></a>
      </nav>
      <div className="weekend-front">
        <article className="weekend-lead" aria-labelledby="weekend-lead-title">
          <div className="weekend-lead-head">
            <p className="weekend-kicker">Featured story · Applicant research</p>
            <h2 id="weekend-lead-title"><Link to={APPLICANT_STORY}>{applicantStory.title}</Link></h2>
          </div>
          <figure className="weekend-cover">
            <img src={applicantStory.socialImage} width="1200" height="630" alt="Applicant growth from 37 to 134, a rise of 262 percent" fetchpriority="high" />
          </figure>
          <div className="weekend-lead-foot">
            <p className="weekend-dek">From 37 to 134 applicants: who applied, what they want to build, and how to make it easier to volunteer.</p>
            <Link className="weekend-link" to={APPLICANT_STORY}>Read the lead story <span aria-hidden="true">↗</span></Link>
          </div>
        </article>
        <h2 className="weekend-sectionhead">Our Data Journalism &amp; Impact Stories</h2>
        <p className="weekend-desk">Impact desk</p>
        <article className="weekend-tile weekend-report">
          <header className="weekend-tile-head">
            <p className="weekend-kicker">2026 impact report</p>
            <h3><a href={REPORT.path}>{REPORT.title}</a></h3>
          </header>
          <figure className="weekend-cover">
            <img src="/images/impact/speeders-team-work.webp" alt="Hackathon volunteers working together at a long table with laptops" loading="lazy" />
          </figure>
          <p className="weekend-dek">A year of pro bono technology built with nonprofits and volunteers. Preliminary figures.</p>
        </article>
        {narratives.stories.map((story) => (
          <article key={story.id} id={story.id} className={`weekend-tile weekend-${story.slug}`}>
            <header className="weekend-tile-head">
              <p className="weekend-kicker">{story.kicker}</p>
              <h3><Link to={impactStoryPath(story.slug)}>{story.title}</Link></h3>
            </header>
            <StoryCover story={story} />
            <p className="weekend-dek">{story.dek}</p>
          </article>
        ))}
      </div>
      <nav className="weekend-directory" aria-label="More in this edition">
        <a href="#tools">Open-source tools <span aria-hidden="true">↘</span></a>
        <a href="#funder-faq">Funder FAQ <span aria-hidden="true">↘</span></a>
      </nav>
    </div>

    <section className="impact-tools" id="tools" aria-labelledby="impact-tools-title">
      <div className="impact-tools-wrap">
        <p className="eyebrow">Open-source tools</p>
        <h2 className="display-heading" id="impact-tools-title">Tools built for the public good</h2>
        <p className="impact-tools-sub">
          Free civic tech from our volunteers that nonprofits, reporters and residents can use today.
        </p>
        <div className="impact-tools-grid">
          {tools.map((tool, index) => (
            <article key={tool.id} className={`impact-tool paper-card accent-${TINTS[index % 3]}`}>
              <span className={`impact-kicker tint-${TINTS[index % 3]}`}>{tool.kicker}</span>
              <h3>{tool.title}</h3>
              <p>{tool.impact}</p>
              <ul className="impact-tool-stats">
                {tool.stats.map((stat) => (<li key={stat}>{stat}</li>))}
              </ul>
              <a className="impact-link" href={tool.url} target="_blank" rel="noopener noreferrer">
                Visit {tool.displayUrl} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="impact-faq" id="funder-faq" aria-labelledby="impact-faq-title">
      <div className="impact-faq-wrap">
        <h2 className="display-heading" id="impact-faq-title">Questions funders ask</h2>
        {narratives.faqs.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>

    <section className="page-cta-row impact-cta">
      <div>
        <h2 className="impact-cta-title">Fund the next impact story</h2>
        <p>Sponsor pro bono AI and data work for nonprofits, or bring us your own challenge.</p>
      </div>
      <div className="impact-cta-actions">
        <Link className="button accent" to="/partner">Partner with us</Link>
        <Link className="button secondary" to="/volunteer">Volunteer with us</Link>
        <a className="button secondary" href={siteProperties.calendlyUrl} target="_blank" rel="noopener noreferrer">
          Book a free call
        </a>
      </div>
    </section>
  </main>
);

export default ImpactStories;
