import PropTypes from 'prop-types';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from './Seo';
import narratives from '../data/impactnarratives.json';
import siteProperties from '../data/siteproperties.json';
import { IMPACT_INDEX, SITE_URL, impactStoryPath } from '../data/impactRoutes';
import { readConsent } from '../consent/consent';
import { recordImpactStoryClick } from '../tracking/impactStoryClick';
import './ImpactStories.css';
import applicantStory from '../data/applicantStory';
import { ThemeChart, VolumeChart } from './ApplicantDataCharts';
import { ApplicantReel, ReachExplorer } from './ApplicantReel';
import './ApplicantPreviewArticle.css';

const impactArticleSchema = (story) => {
  const url = `${SITE_URL}${impactStoryPath(story.slug)}`;
  const previewImage = story.socialImage || story.image;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        url,
        headline: story.title,
        description: story.description,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: { '@type': 'Organization', name: 'Data Diplomats for Nonprofits', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'Data Diplomats for Nonprofits', url: SITE_URL },
        ...(story.published ? { datePublished: story.published } : {}),
        ...(previewImage ? { image: `${SITE_URL}${previewImage}` } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Impact Stories', item: `${SITE_URL}${IMPACT_INDEX}` },
          { '@type': 'ListItem', position: 3, name: story.title, item: url },
        ],
      },
    ],
  };
};

const sections = {
  reach: () => <ReachExplorer />,
  timing: () => <div className="ap-story ap-editorial-chart"><VolumeChart /></div>,
  motivation: () => <div className="ap-story ap-editorial-chart"><ThemeChart /></div>,
  report: () => <p><a className="impact-link" href="/impact-report/2026/data-diplomats-2026-impact-report.pdf">Read the full analysis and methods in the impact report appendix →</a></p>,
  heading: ({ text }) => <h2>{text}</h2>,
  paragraph: ({ text }) => <p>{text}</p>,
  quote: ({ text }) => <blockquote>{text}</blockquote>,
  figure: ({ src, alt, caption, width, height }) => (
    <figure>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  ),
  list: ({ items }) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>,
};

function trackClick(slug, destination) {
  recordImpactStoryClick({
    slug, destination, consent: readConsent(), tag: window.gtag,
    measurementId: import.meta.env.VITE_GA_MEASUREMENT_ID,
  });
}

const ArticleActions = ({ slug }) => (
  <section className="impact-article-cta" aria-labelledby="impact-article-cta-title">
    <p className="eyebrow">For nonprofits</p>
    <h2 id="impact-article-cta-title">Have a project your nonprofit could use help with?</h2>
    <p>Tell us what you need, or book a 30-minute call to talk it through.</p>
    <div className="impact-cta-actions">
      <a className="button accent" href={siteProperties.nonprofitInquiryFormUrl}
        target="_blank" rel="noopener noreferrer" onClick={() => trackClick(slug, 'form')}>
        Request pro bono help
      </a>
      <a className="button secondary" href={siteProperties.calendlyUrl}
        target="_blank" rel="noopener noreferrer" onClick={() => trackClick(slug, 'appointment')}>
        Book a call
      </a>
    </div>
  </section>
);
ArticleActions.propTypes = { slug: PropTypes.string.isRequired };

export default function ImpactArticle() {
  const { slug } = useParams();
  const story = slug === applicantStory.slug ? applicantStory : narratives.stories.find((entry) => entry.slug === slug);

  if (!story) {
    return (
      <main className="impact-article impact-missing">
        <Helmet><title>Impact story not found | Data Diplomats</title><meta name="robots" content="noindex" /></Helmet>
        <h1>Impact story not found</h1>
        <Link to={IMPACT_INDEX}>Browse impact stories</Link>
      </main>
    );
  }

  const previewImage = story.socialImage || story.image;
  const related = narratives.stories.filter((entry) => entry.slug !== slug);
  return (
    <main className="impact-page impact-article">
      <Seo
        title={`${story.title} | Data Diplomats`}
        description={story.description}
        type="article"
        name="Data Diplomats for Nonprofits"
        canonicalPath={impactStoryPath(slug)}
        image={previewImage ? `${SITE_URL}${previewImage}` : undefined}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(impactArticleSchema(story)).replace(/</g, '\\u003c')}</script>
      </Helmet>
      <nav className="impact-article-back" aria-label="Breadcrumb">
        <Link to={IMPACT_INDEX}>← All impact stories</Link>
      </nav>
      <article aria-labelledby="impact-article-title">
        <header className={`impact-article-hero impact-hero-${story.tint}${story === applicantStory ? ' impact-applicant-hero' : ''}`}>
          <p className="eyebrow">{story.kicker}</p>
          <h1 id="impact-article-title">{story.title}</h1>
          {story !== applicantStory && <p className="impact-article-dek">{story.dek}</p>}
          {story.partners?.length > 0 && <p className="impact-partners">With {story.partners.join(', ')}</p>}
        </header>
        {story === applicantStory && <>
          <div className="impact-applicant-shell"><ApplicantReel /></div>
          <div className="impact-applicant-intro" id="applicant-article-body" tabIndex="-1">
            <p className="impact-partners">Data Diplomats for Nonprofits · 2026 Impact Report</p>
            <p className="impact-article-dek">{story.dek}</p>
          </div>
        </>}
        {story.image && <img className="impact-article-image" src={story.image} alt={story.imageAlt} />}
        {story !== applicantStory && <ul className="impact-stats impact-article-stats" aria-label="Project at a glance">
          {story.stats.map(({ value, label }) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}
        </ul>}
        <div className={`impact-article-copy${story === applicantStory ? ' impact-applicant-copy' : ''}`}>
          {story.body.map((block, index) => {
            const render = sections[block.type];
            return render ? <div key={index} className="impact-copy-block">{render(block)}</div> : null;
          })}
        </div>
        <ArticleActions slug={slug} />
      </article>
      <aside className="impact-related" aria-label="More impact stories">
        <h2>More impact stories</h2>
        <ul>{related.map((entry) => (
          <li key={entry.slug}><Link to={impactStoryPath(entry.slug)}>{entry.title}</Link></li>
        ))}</ul>
      </aside>
    </main>
  );
}
