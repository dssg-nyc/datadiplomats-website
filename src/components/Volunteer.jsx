import Seo from './Seo';
import PageIntro from './PageIntro';
import SectionLink from './SectionLink';
import VolunteerForm from './VolunteerForm';
import Venn from './Venn';
import siteProperties from '../data/siteproperties.json';
import './Ecosystem.css';
import './Volunteer.css';

const ROLES = [
  { title: 'Forward deployed engineer', id: 'engineering', body: 'Build AI tools with the people who will use them. GrantPilot AI, built pro bono, helps small nonprofits find and match grants.' },
  { title: 'Data engineer', body: 'Build the pipelines behind public-interest tools. Unredacted Monitor brings together FEC, SEC, DOJ and GAO records on a 5-minute refresh.' },
  { title: 'Data science', body: 'Turn public and nonprofit data into answers, such as dashboards that flag repeat speeders for Families for Safe Streets (a prototype).' },
];

// Circle colours match ROLES in order: navy, orange, green.
const WORDS = {
  biz: { lines: ['Forward Deployed', 'Engineer'], tag: 'AI tools' },
  eng: { lines: ['Data', 'Engineer'], tag: 'Pipelines' },
  sci: { lines: ['Data', 'Science'], tag: 'Answers' },
};

const CALLS = {
  biz: ['Build with the', 'people who use it'],
  eng: ['Bring public', 'records together'],
  civic: ['Civic tech built', 'for nonprofits'],
  gtm: ['Test tools with', 'real data'],
  policy: ['Data ready', 'to analyze'],
  sci: ['Dashboards that answer', 'real questions'],
};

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

    <section className="volunteer-roles" aria-labelledby="volunteer-roles-title">
      <div className="volunteer-wrap academy-preview-wrap">
        <div className="academy-preview-copy">
          <p className="eyebrow">Open roles</p>
          <h2 className="display-heading" id="volunteer-roles-title">Who we’re looking for</h2>
          <dl>
            {ROLES.map(({ title, id, body }) => (
              <div key={title} id={id}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
          <p className="volunteer-also">Also welcome: web development, database design, cloud architecture and data storytelling.</p>
        </div>
        <Venn
          label="Three overlapping volunteer roles: forward deployed engineer, data engineer and data science. Also welcome: web development, database design, cloud architecture and data storytelling."
          words={WORDS}
          calls={CALLS}
        />
      </div>
    </section>

    <VolunteerForm />

    <section className="volunteer-faq" aria-labelledby="volunteer-faq-title">
      <div className="volunteer-wrap">
        <h2 className="display-heading" id="volunteer-faq-title">Common questions</h2>
        <div className="volunteer-faq-grid">
          {QUESTIONS.map(({ q, a }) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default Volunteer;
