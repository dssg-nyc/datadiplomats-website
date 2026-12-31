import PropTypes from 'prop-types';
import { Link, Navigate, useLocation } from 'react-router-dom';
import './Home.css';
import diplomatsData from '../data/diplomats.json';
import narratives from '../data/impactnarratives.json';
import partnerLogos from '../data/partnerlogos.json';
import applicantStory from '../data/applicantStory';
import { APPLICANT_STORY, IMPACT_INDEX, impactStoryPath } from '../data/impactRoutes';
import Seo from './Seo';
import SectionLink from './SectionLink';
import NeonSun from './NeonSun';
import Ecosystem from './Ecosystem';
import DonateBanner from './DonateBanner';
import LogoCloud from './LogoCloud';
import EmployerCircle from './EmployerCircle';

const TRACKS = [
  {
    title: 'Computational Social Science',
    body: 'Use evidence to understand what changed and who benefited.',
    links: [
      { label: 'Research', to: '/research' },
      { label: 'Vitruvian Lab', to: '/research', section: 'vitruvian-lab' },
      { label: '2026 impact report', href: '/impact-report/2026/' },
    ],
    join: 'Researchers: volunteer',
  },
  {
    title: 'Data Science & AI Apps',
    body: 'Turn public and nonprofit data into answers, and build open-source AI tools with the people who use them.',
    links: [
      { label: 'Open-source apps', to: '/apps' },
      { label: 'Engineering roles', to: '/volunteer', section: 'engineering' },
    ],
    join: 'Data scientists and AI engineers: volunteer',
  },
  {
    title: 'Social Innovation',
    body: 'Start from a community problem and carry it to impact.',
    links: [
      { label: 'Our impact model', to: '/impact-model' },
      { label: 'Fellowship', to: '/fellowship' },
      { label: 'AI workshops', to: '/workshops' },
      { label: 'Nonprofit partnerships', to: '/partner' },
    ],
    join: 'Organizers and builders: volunteer',
  },
];

const FRONT_STORIES = narratives.stories.slice(0, 3);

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
            <h1 id="home-title"><span>Computational social science.</span> <span>Data science &amp; AI apps.</span> <em>Social innovation.</em></h1>
            <p>
              We believe in a new kind of human-centered renaissance, where science, art and
              technology come together to serve communities.
            </p>
            <div className="home-actions">
              <SectionLink className="button accent" page="/volunteer" section="join">Volunteer with us</SectionLink>
              <SectionLink className="button quiet" section="tracks">Find your track</SectionLink>
            </div>
          </div>
        </div>
      </section>

      <Ecosystem />

      <section className="home-block home-logos" aria-label="Our members and event collaborators">
        <div className="home-wrap partner-logo-grid">
          <LogoCloud title="Our members" logos={partnerLogos.members} />
          <LogoCloud title="Event collaborators" logos={partnerLogos.eventCollaborators} />
        </div>
      </section>

      <section className="home-block" aria-label="Where our volunteers work">
        <div className="home-wrap">
          <EmployerCircle />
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
          <h2 className="display-heading" id="home-stories-title">Our Data Journalism &amp; Impact Stories</h2>
          {/* A short edition of the /impact-stories front page, built from the same story data. */}
          <div className="home-paper">
            <p className="home-masthead">The Data Diplomat</p>
            <p className="home-tagline">Impact stories for social good</p>
            <p className="home-folio">
              <span>Front page</span>
              <a href="/impact-report/2026/">2026 Impact Report <span aria-hidden="true">↗</span></a>
            </p>
            <div className="home-front">
              <article className="home-story home-story-lead">
                <img src={applicantStory.socialImage} width="1200" height="630" alt="Applicant growth from 37 to 134, a rise of 262 percent" loading="lazy" />
                <div>
                  <p className="home-kicker">Featured story · {applicantStory.kicker}</p>
                  <h3><Link to={APPLICANT_STORY}>{applicantStory.title}</Link></h3>
                  <p className="home-dek">From 37 to 134 applicants: who applied, what they want to build, and how to make it easier to volunteer.</p>
                  <p className="home-read" aria-hidden="true">Read the lead story ↗</p>
                </div>
              </article>
              {FRONT_STORIES.map((story) => (
                <article key={story.slug} className="home-story">
                  <img src={story.image} alt={story.imageAlt} loading="lazy" />
                  <div>
                    <p className="home-kicker">{story.kicker}</p>
                    <h3><Link to={impactStoryPath(story.slug)}>{story.title}</Link></h3>
                    <p className="home-dek">{story.dek}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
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
