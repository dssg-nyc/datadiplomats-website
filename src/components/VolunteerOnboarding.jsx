import { Helmet } from 'react-helmet-async';
import Seo from './Seo';
import links from '../data/onboarding.json';
import './VolunteerOnboarding.css';

const ORG = 'https://github.com/dssg-nyc';

const FOLLOW = [
  { repo: 'nonprofit-success-ai', what: 'the Nonprofit Success Portal' },
  { repo: 'grantpilot-ai', what: 'AI grant search and drafting' },
  { repo: 'FOIA-Fluent', what: 'public-records requests with AI' },
  { repo: 'datadiplomats-website', what: 'this website' },
];

const PROJECTS = [
  {
    name: 'Nonprofit Success Portal',
    need: 'Connect the portal to Salesforce, get it ready for production and prepare a pilot with 2 to 3 nonprofits.',
    skills: 'Forward deployed and data engineering',
    links: [95, 99, 100].map((n) => ({ label: `Task #${n}`, href: `${ORG}/nonprofit-success-ai/issues/${n}` })),
  },
  {
    name: 'GrantPilot AI',
    need: 'Let a nonprofit set up its profile from its website address, and check that the organization is real.',
    skills: 'AI and software engineering',
    links: [{ label: 'Task #1', href: `${ORG}/grantpilot-ai/issues/1` }],
  },
  {
    name: '2027 hackathon series',
    need: 'Research challenge ideas and help organize. Still in planning.',
    skills: 'Data science, research and organizing',
    links: [],
  },
];

const out = { target: '_blank', rel: 'noopener noreferrer' };

const VolunteerOnboarding = () => (
  <main className="onboard">
    <Seo title="Volunteer Onboarding | Data Diplomats" description="First steps for new Data Diplomats volunteers." type="website" name="Volunteer onboarding" />
    <Helmet><meta name="robots" content="noindex" /></Helmet>
    <header>
      <p className="eyebrow">Volunteer onboarding</p>
      <h1>Welcome. Start here.</h1>
      <p>Four quick steps, then pick a project.</p>
    </header>

    <ol className="onboard-steps">
      <li className="paper-card">
        <h2>Join our Slack</h2>
        <p>This is where the work happens. Say hi, tell us your role track and the time you have.</p>
        <a className="button accent" href={links.slackInviteUrl} {...out}>Join NYC-DSSG on Slack</a>
      </li>
      <li className="paper-card">
        <h2>Follow our GitHub</h2>
        <p>Follow <a href={ORG} {...out}>github.com/dssg-nyc</a>, then watch the repos that match your skills:</p>
        <ul>
          {FOLLOW.map(({ repo, what }) => (
            <li key={repo}><a href={`${ORG}/${repo}`} {...out}>{repo}</a>: {what}</li>
          ))}
        </ul>
      </li>
      <li className="paper-card">
        <h2>Connect on LinkedIn</h2>
        <p><a href="https://www.linkedin.com/groups/13349223/" {...out}>Join our LinkedIn group</a>.</p>
      </li>
      <li className="paper-card">
        <h2>Subscribe on Substack</h2>
        <p><a href="https://ai4nonprofits.substack.com/" {...out}>The Data Diplomat</a> covers jobs, grants and volunteer projects.</p>
      </li>
    </ol>

    <div className="onboard-work">
      <h2 id="onboard-projects">Current ongoing projects that need your help</h2>
      <div className="onboard-projects">
        {PROJECTS.map((p) => (
          <article key={p.name} className="paper-card accent-orange">
            <h3>{p.name}</h3>
            <p>{p.need}</p>
            <p className="onboard-skills">{p.skills}</p>
            {p.links.length > 0 && <p>{p.links.map((l) => <a key={l.href} href={l.href} {...out}>{l.label}</a>)}</p>}
          </article>
        ))}
      </div>
      <p className="onboard-foot">Post in Slack before you start a task, so two people don’t build the same thing. Questions? <a href="mailto:dssgnyc@gmail.com">dssgnyc@gmail.com</a></p>
    </div>
  </main>
);

export default VolunteerOnboarding;
