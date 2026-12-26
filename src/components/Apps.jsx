import { Link } from 'react-router-dom';
import './Apps.css';
import Seo from './Seo';
import PageIntro from './PageIntro';
import ImpactCarousel from './carousel/ImpactCarousel';
import stories from '../data/impactstories.json';
import siteProperties from '../data/siteproperties.json';

const TINTS = ['blue', 'orange', 'green'];

const Apps = () => (
  <div className="portfolio-page">
    <Seo
      title="Open-Source AI and Data Tools for Social Good | Data Diplomats"
      description="Free civic tech built by volunteers, including FOIA Fluent, Unredacted Monitor and GrantPilot AI."
      type="website"
      name="Apps"
    />

    <PageIntro
      eyebrow="Apps"
      title={<>Open-source AI and data tools, <em>free to use.</em></>}
      actions={<Link className="button accent" to="/volunteer">Help build them: volunteer with us</Link>}
    >
      Tools our volunteers have built for nonprofits, reporters, and residents — each one aimed at
      making a public system easier to see, use, or fund.
    </PageIntro>

    <ImpactCarousel />

    <section className="portfolio-list" aria-labelledby="portfolio-list-title">
      <div className="portfolio-wrap">
        <div className="portfolio-list-head">
          <p className="eyebrow">Every project</p>
          <h2 className="display-heading" id="portfolio-list-title">What each tool does</h2>
        </div>

        <div className="portfolio-grid">
          {stories.map((story, index) => (
            <article key={story.id} className={`portfolio-card paper-card accent-${TINTS[index % 3]}`}>
              <a
                className="portfolio-shot"
                href={story.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img src={story.image} alt="" loading="lazy" />
              </a>
              <div className="portfolio-body">
                <span className={`portfolio-kicker tint-${TINTS[index % 3]}`}>{story.kicker}</span>
                <h3 className="portfolio-title">{story.title}</h3>
                <p className="portfolio-impact">{story.impact}</p>
                <ul className="portfolio-stats">
                  {story.stats.map((stat) => (
                    <li key={stat}>{stat}</li>
                  ))}
                </ul>
                <a className="portfolio-link" href={story.url} target="_blank" rel="noopener noreferrer">
                  Visit {story.displayUrl} →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="portfolio-cta">
          <div>
            <h2 className="portfolio-cta-title">Need something like this for your organization?</h2>
            <p className="portfolio-cta-body">Tell us what’s hard. Our volunteers build it with you, pro bono.</p>
          </div>
          <a className="button accent" href={siteProperties.calendlyUrl} target="_blank" rel="noopener noreferrer">
            Book a free call
          </a>
        </div>
      </div>
    </section>
  </div>
);

export default Apps;
