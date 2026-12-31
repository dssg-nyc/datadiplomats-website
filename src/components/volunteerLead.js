// Turns volunteer answers into a Salesforce Web-to-Lead form post. Every
// volunteer Lead has Lead Source "Volunteer", which keeps it apart from
// nonprofit grant leads (Lead Source "Web").
import { normalizeLinkedIn } from './volunteerFields.js';

export const LEAD_SOURCE = 'Volunteer';

export const isFormReady = (config) => Boolean(config.recaptchaSiteKey)
  && Object.values(config.customFieldIds).every(Boolean);

export function volunteerEntries(answers, config, { recaptchaResponse, timestamp }) {
  const text = (name) => String(answers[name] ?? '').trim();
  const words = text('name').split(/\s+/);
  const entries = [
    ['captcha_settings', JSON.stringify({ keyname: config.recaptchaKeyName, fallback: 'true', orgId: config.orgId, ts: String(timestamp) })],
    ['oid', config.orgId],
    ['retURL', config.returnUrl],
    ['lead_source', LEAD_SOURCE],
  ];
  const add = (name, value) => { if (value) entries.push([name, value]); };
  if (words.length > 1) add('first_name', words[0]);
  add('last_name', words.length > 1 ? words.slice(1).join(' ') : words[0]);
  add('email', text('email').toLowerCase());
  // Lead requires a company; "Individual" matches the earlier volunteer import.
  add('company', text('employer') || 'Individual');
  add('title', text('role'));
  add('city', text('location'));
  // The type goes in the description: Salesforce's older spectrum field only
  // accepts 1 to 5, so it is no longer sent and its earlier answers stay as they are.
  add('description', [text('type') && `Volunteer type: ${text('type')}`, text('note')].filter(Boolean).join('\n\n'));

  const custom = (key, value) => [].concat(value ?? []).forEach((item) => add(config.customFieldIds[key], item));
  ['expertise', 'experience', 'interests', 'associate', 'track', 'availability', 'status'].forEach((key) => custom(key, answers[key]));
  custom('github', text('github').replace(/^@/, ''));
  custom('linkedin', normalizeLinkedIn(answers.linkedin));
  // Checkbox fields: "1" ticks the box; an unticked box is left out.
  custom('conduct', answers.conduct ? '1' : '');
  custom('contactConsent', answers.contactConsent ? '1' : '');
  custom('newsletter', answers.newsletter ? 'Opted in' : 'No newsletter');
  entries.push(['g-recaptcha-response', recaptchaResponse]);
  return entries;
}
