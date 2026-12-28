import Seo from './Seo';
import PageIntro from './PageIntro';
import SectionLink from './SectionLink';
import VolunteerForm from './VolunteerForm';
import siteProperties from '../data/siteproperties.json';
import './Volunteer.css';

const TRACKS = [
  { title: 'Data science', tint: 'blue', body: 'Turn public and nonprofit data into answers, such as dashboards that flag repeat speeders for Families for Safe Streets (a prototype).' },
  { title: 'Data engineer', tint: 'orange', body: 'Build the pipelines behind public-interest tools. Unredacted Monitor brings together FEC, SEC, DOJ and GAO records on a 5-minute refresh.' },
  { title: 'Forward deployed engineer', tint: 'green', id: 'engineering', body: 'Build AI tools with the people who will use them. GrantPilot AI, built pro bono, helps small nonprofits find and match grants.' },
  { title: 'Also welcome', tint: 'blue', body: 'Web development, database design, cloud architecture and data storytelling.' },
];

const QUESTIONS = [
  { q: 'How much time does it take?', a: 'The volunteer network is flexible. You pick up work when you have the time.' },
  { q: 'Do I need to code?', a: 'Not for the cohort program, which needs no tech experience.' },
  { q: 'What has the community built?', a: 'A WhatsApp meal planner prototype for Queens families and a referral map for Brooklyn caseworkers.' },
];

const Volunteer = () => (
  <main className="volunteer-page">
    <Seo
      title="Ethical and Responsible AI: Volunteer With Us | Data Diplomats"
      description="Put ethical, responsible AI to work with nonprofits. Volunteer with us as a data scientist, data engineer or forward deployed engineer."
      type="website"
      name="Volunteer"
    />

    <PageIntro
      eyebrow="Volunteer"
      title={<>Build ethical and responsible AI <em>with nonprofits.</em></>}
      actions={(
        <>
          <SectionLink className="button accent" page="/volunteer" section="join">
            Volunteer with us
          </SectionLink>
          <a className="button secondary" href={siteProperties.eventsUrl} target="_blank" rel="noopener noreferrer">
            Meet us at an event
          </a>
        </>
      )}
    >
      Join our network of data, AI and IT professionals on tech volunteer projects for social good:
      pro bono work, hackathons and office hours.
    </PageIntro>

    <section className="volunteer-tracks" aria-labelledby="volunteer-roles-title">
      <h2 className="volunteer-roles-title" id="volunteer-roles-title">We are looking for volunteers in these roles:</h2>
      {TRACKS.map((track) => (
        <article key={track.title} id={track.id} className={`volunteer-track paper-card accent-${track.tint}`}>
          <h3>{track.title}</h3>
          <p>{track.body}</p>
        </article>
      ))}
    </section>

    <VolunteerForm />

    <section className="volunteer-faq" aria-label="Volunteer questions">
      {QUESTIONS.map(({ q, a }) => (
        <div key={q}>
          <h2>{q}</h2>
          <p>{a}</p>
        </div>
      ))}
    </section>
  </main>
);

export default Volunteer;
