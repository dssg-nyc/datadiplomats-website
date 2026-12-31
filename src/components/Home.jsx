import PropTypes from 'prop-types';
import { Link, Navigate, useLocation } from 'react-router-dom';
import './Home.css';
import diplomatsData from '../data/diplomats.json';
import partnerLogos from '../data/partnerlogos.json';
import { IMPACT_INDEX } from '../data/impactRoutes';
import Seo from './Seo';
import SectionLink from './SectionLink';
import NeonSun from './NeonSun';
import DonateBanner from './DonateBanner';
import LogoCloud from './LogoCloud';

const TRACKS = [
  {
    title: 'Data Science',
    body: 'Turn public and nonprofit data into answers.',
    links: [
      { label: 'Research', to: '/research' },
      { label: 'Vitruvian Lab', to: '/research', section: 'vitruvian-lab' },
      { label: '2026 impact report', href: '/impact-report/2026/' },
    ],
    join: 'Data scientists: volunteer',
  },
  {
    title: 'AI Engineering',
    body: 'Build open-source AI tools with the people who use them.',
    links: [
      { label: 'Open-source apps', to: '/apps' },
      { label: 'Engineering roles', to: '/volunteer', section: 'engineering' },
    ],
    join: 'AI and data engineers: volunteer',
  },
  {
    title: 'Social Innovation',
    body: 'Start from a community problem and carry it to impact.',
    links: [
      { label: 'Fellowship', to: '/fellowship' },
      { label: 'AI workshops', to: '/workshops' },
      { label: 'Nonprofit partnerships', to: '/partner' },
    ],
    join: 'Organizers and builders: volunteer',
  },
];

const TrackLink = ({ label, to, section, href }) => {
  if (href) return <a href={href}>{label}</a>;
  if (section) return <SectionLink page={to} section={section}>{label}</SectionLink>;
  return <Link to={to}>{label}</Link>;
};

TrackLink.propTypes = {
  label: PropTypes.string.isRequired,
  to: PropTypes.string,
  section: PropTypes.string,
  href: PropTypes.string,
};

const Home = () => {
  const { hash } = useLocation();
  // The program sections used to be on the homepage; keep old links working.
  if (diplomatsData.sections.some(({ id }) => hash === `#${id}`)) {
    return <Navigate to={{ pathname: '/fellowship', hash }} replace />;
  }

  return (
    <main className="home-page">
      <Seo
        title="Ethical and Responsible AI for Social Good | Data Diplomats"
        description="Volunteer your data science, AI engineering and social innovation skills with nonprofits, or train with a Data Diplomats cohort."
        type="website"
        name="Data Diplomats for Nonprofits"
      />

      <section className="home-hero" aria-labelledby="home-title">
        <NeonSun />
        <div className="neon-horizon" aria-hidden="true" />
        <div className="home-wrap">
          <div className="home-lead">
            <p className="eyebrow">Volunteer tech for nonprofits</p>
            <h1 id="home-title">Data science. AI engineering. <em>Social innovation.</em></h1>
            <p>
              Give your technical skills to nonprofits. Join projects as your time allows, or train with
              a Data Diplomats cohort.
            </p>
            <div className="home-actions">
              <SectionLink className="button accent" page="/volunteer" section="join">Volunteer with us</SectionLink>
              <SectionLink className="button quiet" section="tracks">Find your track</SectionLink>
            </div>
          </div>
        </div>
      </section>

      <section className="home-block home-logos" aria-label="Our members and event collaborators">
        <div className="home-wrap partner-logo-grid">
          <LogoCloud title="Our members" logos={partnerLogos.members} />
          <LogoCloud title="Event collaborators" logos={partnerLogos.eventCollaborators} />
        </div>
      </section>

      <section className="home-block" id="tracks" aria-labelledby="home-tracks-title">
        <div className="home-wrap">
          <p className="eyebrow">Three ways in</p>
          <h2 className="display-heading" id="home-tracks-title">Pick your track</h2>
          <div className="home-tracks">
            {TRACKS.map((track, index) => (
              <article key={track.title} className="home-track">
                <span className="home-track-number" aria-hidden="true">0{index + 1}</span>
                <h3>{track.title}</h3>
                <p>{track.body}</p>
                <ul>{track.links.map((link) => <li key={link.label}><TrackLink {...link} /></li>)}</ul>
                <SectionLink className="home-track-join" page="/volunteer" section="join">
                  {track.join} <span aria-hidden="true">→</span>
                </SectionLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-block" aria-labelledby="home-stories-title">
        <div className="home-wrap">
          <p className="eyebrow">News</p>
          <h2 className="display-heading" id="home-stories-title">From the field</h2>
          {/* A screenshot of the /impact-stories front page: recapture it when the stories change. */}
          <Link className="home-front" to={IMPACT_INDEX}>
            <picture>
              <source media="(max-width: 768px)" srcSet="/images/news-front-phone.webp" width="780" height="2562" />
              <img
                src="/images/news-front-desktop.webp"
                width="1600"
                height="1820"
                loading="lazy"
                alt="Front page of The Data Diplomat, led by the story Our Applicant Pool More Than Tripled In a Year. Open the news page."
              />
            </picture>
          </Link>
          <p className="home-all"><Link to={IMPACT_INDEX}>Read all news <span aria-hidden="true">→</span></Link></p>
        </div>
      </section>

      <section className="home-block home-last" aria-labelledby="home-join-title">
        <div className="home-wrap">
          <div className="home-join">
            <div>
              <p className="eyebrow">Join the network</p>
              <h2 className="display-heading" id="home-join-title">Ready to build?</h2>
              <p>Pro bono projects, hackathons and office hours.</p>
            </div>
            <SectionLink className="button accent" page="/volunteer" section="join">Volunteer with us</SectionLink>
          </div>
        </div>
      </section>

      <DonateBanner />
    </main>
  );
};

export default Home;
