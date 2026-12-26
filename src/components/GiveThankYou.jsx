import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import './Give.css';
import Seo from './Seo';
import PageIntro from './PageIntro';
import { subscribeConsent } from '../consent/consent';
import { reportDonation } from '../tracking/donationConversion';

/** Where Givebutter sends donors after a gift. */
const GiveThankYou = () => {
  const { search } = useLocation();

  useEffect(() => {
    reportDonation(search);
    // A first-time visitor may accept cookies while on this page.
    return subscribeConsent(() => reportDonation(search));
  }, [search]);

  return (
    <div className="give-page">
      <Seo
        title="Thank you - Data Diplomats"
        description="Thank you for supporting Data Diplomats."
        type="website"
        name="Give"
      />
      <Helmet><meta name="robots" content="noindex" /></Helmet>

      <PageIntro eyebrow="Give" title={<>Thank <em>you.</em></>}>
        Your gift supports Data Diplomats. Givebutter will email your receipt.
      </PageIntro>

      <section className="give-section">
        <div className="give-wrap">
          <div style={{ paddingBottom: '4rem' }}>
            <Link className="button accent" to="/">Back to Data Diplomats</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GiveThankYou;
