import test from 'node:test';
import assert from 'node:assert/strict';
import { stepError, steps } from '../src/components/volunteerFields.js';
import { isFormReady, volunteerEntries } from '../src/components/volunteerLead.js';

const keys = ['expertise', 'experience', 'interests', 'associate', 'newsletter', 'contactConsent', 'conduct', 'github', 'linkedin', 'track', 'availability', 'status'];
const config = { orgId: 'org', returnUrl: 'r', recaptchaKeyName: 'k', recaptchaSiteKey: 's', customFieldIds: Object.fromEntries(keys.map((k) => [k, `id-${k}`])) };
const answers = {
  name: 'Ada Lovelace', email: 'Ada@Example.com', role: 'Engineer', location: 'London', expertise: ['DevOps', 'Database'],
  github: '@ada', linkedin: 'linkedin.com/in/ada', type: 'Researcher', note: 'Hello', conduct: true, contactConsent: true,
};

test('volunteer leads are tagged and mapped', () => {
  const entries = volunteerEntries(answers, config, { recaptchaResponse: 'x', timestamp: 1 });
  const all = (name) => entries.filter(([n]) => n === name).map(([, v]) => v);
  assert.deepEqual(all('lead_source'), ['Volunteer']);
  assert.deepEqual(all('company'), ['Individual']);
  assert.deepEqual(all('email'), ['ada@example.com']);
  assert.deepEqual(all('id-expertise'), ['DevOps', 'Database']);
  assert.deepEqual(all('id-github'), ['ada']);
  assert.deepEqual(all('id-linkedin'), ['https://linkedin.com/in/ada']);
  assert.deepEqual(all('description'), ['Volunteer type: Researcher\n\nHello']);
  assert.deepEqual(all('id-newsletter'), ['No newsletter']);
});

test('the form stays closed until every Salesforce field has an ID', () => {
  assert.equal(isFormReady(config), true);
  assert.equal(isFormReady({ ...config, customFieldIds: { ...config.customFieldIds, track: '' } }), false);
});

test('newsletter is optional, both other consents are required', () => {
  const consent = steps.find((s) => s.id === 'consent');
  assert.equal(stepError(consent, { conduct: true, contactConsent: true }), '');
  assert.notEqual(stepError(consent, { conduct: true, newsletter: true }), '');
});
