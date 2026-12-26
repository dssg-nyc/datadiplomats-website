import Seo from './Seo';
import PageIntro from './PageIntro';
import siteProperties from '../data/siteproperties.json';
import './Volunteer.css';

const TRACKS = [
  { title: 'Data science volunteer', tint: 'blue', body: 'Turn public and nonprofit data into answers, such as dashboards that flag repeat speeders for Families for Safe Streets (a prototype).' },
  { title: 'Data analyst volunteer', tint: 'orange', body: 'Find what the numbers say. Volunteers studied ten nonprofit websites and found large images were a common cause of slow pages.' },
  { title: 'AI engineer volunteer', tint: 'green', id: 'engineering', body: 'Build AI tools with the people who will use them. GrantPilot AI, built pro bono, helps small nonprofits find and match grants.' },
  { title: 'Data engineer volunteer', tint: 'blue', body: 'Build the pipelines behind public-interest tools. Unredacted Monitor brings together FEC, SEC, DOJ and GAO records on a 5-minute refresh.' },
  { title: 'Also welcome', tint: 'orange', body: 'Web development, database design, cloud architecture and data storytelling.' },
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
      description="Put ethical, responsible AI to work with nonprofits. Volunteer with us in data science, data analysis, AI engineering and more."
      type="website"
      name="Volunteer"
    />

    <PageIntro
      eyebrow="Volunteer"
      title={<>Build ethical and responsible AI <em>with nonprofits.</em></>}
      actions={(
        <>
          <a className="button accent" href={siteProperties.volunteerFormUrl} target="_blank" rel="noopener noreferrer">
            Volunteer with us
          </a>
          <a className="button secondary" href={siteProperties.eventsUrl} target="_blank" rel="noopener noreferrer">
            Meet us at an event
          </a>
        </>
      )}
    >
      Join our network of data, AI and IT professionals on tech volunteer projects for social good:
      pro bono work, hackathons and office hours.
    </PageIntro>

    <section className="volunteer-tracks" aria-label="Volunteer roles">
      {TRACKS.map((track) => (
        <article key={track.title} id={track.id} className={`volunteer-track paper-card accent-${track.tint}`}>
          <h2>{track.title}</h2>
          <p>{track.body}</p>
        </article>
      ))}
    </section>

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
