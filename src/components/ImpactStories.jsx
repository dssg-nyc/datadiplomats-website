import { Link } from 'react-router-dom';
import './ImpactStories.css';
import Seo from './Seo';
import PageIntro from './PageIntro';
import narratives from '../data/impactnarratives.json';
import tools from '../data/impactstories.json';
import siteProperties from '../data/siteproperties.json';

const SITE_URL = 'https://www.datadiplomats.org';
const TINTS = ['blue', 'orange', 'green'];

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
        itemListElement: narratives.stories.map((story, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: story.title,
          url: `${SITE_URL}/impact-stories/#${story.id}`,
        })),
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

const ImpactStories = () => (
  <div className="impact-page">
    <Seo
      title="Impact Stories: Nonprofit Impact, Pro Bono Tech and Outcomes - Data Diplomats"
      description="Nonprofit impact stories from Data Diplomats: pro bono AI and data projects with Families for Safe Streets, G.I.V.E. Inc., KAVI and more. See the problem, the build, the outcome so far and how we measure it."
      type="website"
      name="Impact Stories"
      image={`${SITE_URL}/images/impact/stop-super-speeders.webp`}
    />
    <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

    <PageIntro eyebrow="Impact stories" title={<>Nonprofit impact, <em>shown with evidence.</em></>}>
      Pro bono AI and data projects built with New York nonprofits. Each story names the problem, what
      volunteers built, the outcome so far, and how we will measure what comes next.
    </PageIntro>

    <nav className="impact-jump" aria-label="Jump to a story">
      {narratives.stories.map((story) => (
        <a key={story.id} href={`#${story.id}`}>{story.kicker}</a>
      ))}
      <a href="#tools">Open-source tools</a>
    </nav>

    <section className="impact-stories" aria-label="Impact stories">
      {narratives.stories.map((story) => (
        <article key={story.id} id={story.id} className={`impact-story paper-card accent-${story.tint}`}>
          {story.image ? (
            <div className="impact-story-image">
              <img src={story.image} alt={story.imageAlt} loading="lazy" />
            </div>
          ) : null}
          <div className="impact-story-body">
            <span className={`impact-kicker tint-${story.tint}`}>{story.kicker}</span>
            <h2 className="impact-story-title">{story.title}</h2>
            <p className="impact-dek">{story.dek}</p>

            <ul className="impact-stats">
              {story.stats.map((stat) => (
                <li key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>

            <dl className="impact-facts">
              <div><dt>The problem</dt><dd>{story.challenge}</dd></div>
              <div><dt>What we built</dt><dd>{story.built}</dd></div>
              <div><dt>Outcome so far</dt><dd>{story.outcome}</dd></div>
              <div><dt>How we will measure impact</dt><dd>{story.measure}</dd></div>
            </dl>

            <p className="impact-partners">With {story.partners.join(', ')}</p>
            {story.link ? (
              <a className="impact-link" href={story.link.href} target="_blank" rel="noopener noreferrer">
                {story.link.label} →
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </section>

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

    <section className="impact-faq" aria-labelledby="impact-faq-title">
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
        <a className="button secondary" href={siteProperties.calendlyUrl} target="_blank" rel="noopener noreferrer">
          Book a free call
        </a>
      </div>
    </section>
  </div>
);

export default ImpactStories;
