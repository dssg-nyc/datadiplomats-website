import { useRef } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { IMPACT_INDEX } from '../data/impactRoutes';
import pool from '../data/applicantPool2026.json';
import { ApplicantReel, GrowthPlot, ReachExplorer } from './ApplicantReel';
import { ExtraPlot } from './ApplicantReelExtra';
import ApplicantAffiliationSankey from './ApplicantAffiliationSankey';
import { ThemeChart, VolumeChart } from './ApplicantDataCharts';
import './ApplicantPreviewArticle.css';

const figures = {
  growth: <GrowthPlot />,
  timing: <div className="ap-story ap-editorial-chart"><VolumeChart /></div>,
  reach: <ReachExplorer />,
  world: <ExtraPlot kind="world" active />,
  employment: <ExtraPlot kind="employment" active />,
  affiliations: <ExtraPlot kind="affiliations" active />,
  motivation: <div className="ap-story ap-editorial-chart"><ThemeChart /></div>,
  'affiliation-motivation': <ApplicantAffiliationSankey />,
};

const [prior, recent] = pool.periods;
const applicantGrowth = Math.round((recent.people - prior.people) / prior.people * 100);

export default function ApplicantEditorial({ story }) {
  const reel = useRef(null);
  return <>
    <div className="impact-applicant-shell"><ApplicantReel ref={reel} /></div>
    <div className="impact-applicant-intro" id="applicant-article-body" tabIndex="-1">
      <header className="impact-applicant-mobile-title">
        <p className="eyebrow">Applicant research</p>
        <h2>Who are our Data Diplomat applicants?</h2>
        <p><strong>{applicantGrowth}% growth YoY</strong> · {prior.people} to {recent.people} unique applicants</p>
      </header>
      <nav className="impact-article-back impact-applicant-mobile-back" aria-label="Breadcrumb">
        <Link to={IMPACT_INDEX}>← All impact stories</Link>
      </nav>
      <p className="impact-partners">Data Diplomats for Nonprofits · 2026 Impact Report</p>
      <p className="impact-article-dek">{story.dek}</p>
    </div>
    <div className="applicant-editorial">
      {story.chapters.map(({ key, label, title, paragraphs }) => (
        <section className={`applicant-chapter applicant-chapter-${key}`} key={key} aria-labelledby={`applicant-chapter-${key}`}>
          <div className="applicant-chapter-copy">
            <p className="applicant-chapter-label">{label}</p>
            <h2 id={`applicant-chapter-${key}`}>{title}</h2>
            {paragraphs.map((copy, index) => <p key={index}>{typeof copy === 'string' ? copy : copy.map(({ text, href }, j) => (
              href ? <a key={j} href={href}>{text}</a> : <span key={j}>{text}</span>
            ))}</p>)}
          </div>
          <div className="applicant-chapter-viz">
            {figures[key]}
            <p className="applicant-chart-credit"><img src="/images/logo3.png" width="16" height="16" alt="" loading="lazy" />datadiplomats.org</p>
          </div>
        </section>
      ))}
      <section className="applicant-chapter applicant-chapter-next" aria-labelledby="applicant-chapter-next">
        <div className="applicant-chapter-copy">
          <p className="applicant-chapter-label">What comes next</p>
          <h2 id="applicant-chapter-next">{story.closingTitle}</h2>
          <p>{story.closingParts.map(({ text, href }, index) => (
            href ? <a key={index} href={href}>{text}</a> : <span key={index}>{text}</span>
          ))}</p>
        </div>
        <div className="applicant-quote-jump">
          <p className="applicant-chapter-label">In their words</p>
          <h3>Build with communities.</h3>
          <button className="impact-link" type="button" onClick={() => reel.current?.showQuote()}>
            Read the applicant’s words <span aria-hidden="true">↑</span>
          </button>
        </div>
      </section>
      <div className="applicant-editorial-methods">
        <p>Source: Data Diplomats application questionnaires for the 2026 and 2027 cohorts. Applicant-level records are private.</p>
        <a className="impact-link" href="/impact-report/2026/data-diplomats-2026-impact-report.pdf">Read the full analysis and methods <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </>;
}
ApplicantEditorial.propTypes = {
  story: PropTypes.shape({
    dek: PropTypes.string.isRequired,
    chapters: PropTypes.arrayOf(PropTypes.shape({
      key: PropTypes.string.isRequired, label: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      paragraphs: PropTypes.arrayOf(PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.arrayOf(PropTypes.shape({ text: PropTypes.string.isRequired, href: PropTypes.string })),
      ])).isRequired,
    })).isRequired,
    closingTitle: PropTypes.string.isRequired,
    closingParts: PropTypes.arrayOf(PropTypes.shape({
      text: PropTypes.string.isRequired, href: PropTypes.string,
    })).isRequired,
  }).isRequired,
};
