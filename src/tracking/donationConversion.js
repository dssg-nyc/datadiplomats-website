// Google Ads donation conversion for /give/thank-you. Givebutter adds
// gb_transaction and gb_amount to the redirect URL; no donor details are read
// or sent.
import { readConsent } from '../consent/consent';

export const DONATION_SEND_TO = 'AW-18527015092/h_eoCJDhu9UdELShr4JF';

const reported = new Set();

// Safe to call again (consent granted later, remount, reload): each
// transaction is reported once per tab.
export const reportDonation = (search) => {
  const params = new URLSearchParams(search);
  const transaction = params.get('gb_transaction');
  if (!transaction || !readConsent()?.advertising || typeof window.gtag !== 'function') return;

  const key = `dssg_donation_${transaction}`;
  if (reported.has(key)) return;
  reported.add(key);
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    // Without storage, Google still de-duplicates on transaction_id.
  }

  const amount = Number(params.get('gb_amount'));
  // gtag() only queues in dataLayer, so this is kept if the tag is still loading.
  window.gtag('event', 'conversion', {
    send_to: DONATION_SEND_TO,
    ...(amount > 0 ? { value: amount, currency: 'USD' } : {}),
    transaction_id: transaction,
  });
};
