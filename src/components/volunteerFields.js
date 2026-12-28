// The volunteer sign-up questions. The first eleven mirror the DSSG-NYC
// Volunteer Registration Google Form; the ones marked `added` help match squads.

export const expertiseOptions = [
  'Software Development', 'Data Engineering', 'Cybersecurity', 'Cloud Architecture', 'UX/UI Design',
  'Analytics & Data Science', 'AI / NLP', 'Workflow Automation', 'DevOps', 'Database', 'Web Design', 'Other',
];
export const experienceOptions = ['0-1 year', '2-5 years', '5-8 years', '8+ years'];
export const interestOptions = ['Education', 'Health & Food', 'Government', 'Urban Transportation', 'Environment'];
export const trackOptions = ['Data science', 'Data engineer', 'Forward deployed engineer', 'Other'];
export const availabilityOptions = ['Under 2 hours', '2-5 hours', '5-10 hours', '10+ hours'];
export const statusOptions = ['Employed', 'Student', 'Employed and studying', 'Neither right now'];
export const spectrumOptions = ['1 (mostly business)', '2', '3 (both equally)', '4', '5 (mostly engineering)'];

export const CONDUCT_LINKS = {
  conduct: 'https://github.com/dssg/hitchhikers-guide/blob/master/sources/dssg-manual/conduct-culture-and-communications/README.md',
  ethics: 'https://dssgfellowship.org/2015/09/18/an-ethical-checklist-for-data-science/',
};

export const steps = [
  { id: 'name', title: 'Name', placeholder: 'Type your name' },
  { id: 'email', title: 'Primary email', type: 'email', placeholder: 'you@example.com' },
  { id: 'role', title: 'Current job or role', placeholder: 'e.g. Data analyst, student' },
  { id: 'github', title: 'GitHub handle', optional: true, placeholder: 'e.g. octocat' },
  { id: 'employer', title: 'Employer', optional: true, placeholder: 'Type your employer’s name' },
  { id: 'status', title: 'Are you employed or a student?', type: 'radio', options: statusOptions, added: true },
  { id: 'location', title: 'Where are you based?', placeholder: 'e.g. Brooklyn, NY', added: true },
  { id: 'linkedin', title: 'LinkedIn URL', optional: true, added: true, placeholder: 'linkedin.com/in/yourname' },
  { id: 'track', title: 'Which role do you want to volunteer in?', type: 'radio', options: trackOptions, added: true },
  { id: 'expertise', title: 'Domain of expertise', type: 'checkbox', options: expertiseOptions, help: 'Select all that apply.' },
  { id: 'experience', title: 'Years of professional experience', type: 'radio', options: experienceOptions },
  { id: 'spectrum', title: 'Where do you sit between business and engineering?', type: 'radio', options: spectrumOptions, optional: true, added: true },
  { id: 'availability', title: 'How much time can you give in a typical week?', type: 'radio', options: availabilityOptions, added: true },
  { id: 'interests', title: 'Which nonprofit areas interest you?', type: 'checkbox', options: interestOptions, optional: true, help: 'Select all that apply.' },
  { id: 'associate', title: 'Are you interested in being a DSSG-NYC Data Diplomat Associate?', type: 'radio', options: ['Yes', 'No'], optional: true },
  { id: 'note', title: 'Is there anything else you want to tell us?', type: 'textarea', optional: true },
  { id: 'consent', title: 'Before you send', type: 'consent' },
];

export const limits = { name: 80, email: 80, role: 128, github: 39, employer: 200, location: 40, linkedin: 255, note: 2000 };

export function normalizeLinkedIn(value) {
  const text = (value ?? '').trim();
  if (!text) return '';
  return `https://${text.replace(/^https?:\/*/i, '')}`;
}

const empty = (value) => (Array.isArray(value) ? value.length === 0 : !String(value ?? '').trim());

// Returns the message for one step, or '' when the answer is fine.
export function stepError(step, answers) {
  if (step.id === 'consent') {
    if (!answers.conduct) return 'Please confirm you reviewed the code of conduct and ethical standards.';
    if (!answers.contactConsent) return 'Please agree to be contacted about volunteering, so we can reach you.';
    return '';
  }
  const value = answers[step.id];
  if (empty(value)) return step.optional ? '' : 'Please answer this question.';
  if (step.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Enter an email like you@example.com.';
  if (step.id === 'linkedin' && !/^https:\/\/([a-z]+\.)?linkedin\.com\/.+/i.test(normalizeLinkedIn(value))) {
    return 'Enter a LinkedIn link, like linkedin.com/in/yourname.';
  }
  return '';
}
