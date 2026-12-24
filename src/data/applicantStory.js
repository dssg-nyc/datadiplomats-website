import pool from './applicantPool2026.json';
import { APPLICANT_STORY_SLUG } from './impactRoutes';

export default {
  slug: APPLICANT_STORY_SLUG,
  socialImage: '/images/social/applicant-pool-2026.png',
  title: pool.title,
  tint: 'orange',
  kicker: 'Applicant research',
  dek: 'Applications to Data Diplomats rose from 37 to 134. The newer pool reached more people in New York and far beyond it. What applicants wrote offers a guide to making nonprofit volunteer work easier to start.',
  description: pool.description,
  stats: [
    { value: '37 → 134', label: 'Unique applicants across the two cohorts' },
    { value: '85', label: '2027 cohort applicants outside Greater NYC' },
    { value: '+262%', label: 'Growth in unique applicants' },
  ],
  body: [
    { type: 'heading', text: 'A bigger pool, near and far' },
    { type: 'paragraph', text: 'All 37 of the 2026 cohort applicants said they were in Greater New York. The next pool included 45 people in Greater New York, 85 outside it and four who were unsure. Both the local pool and the program’s reach grew.' },
    { type: 'reach' },
    { type: 'paragraph', text: 'The newer application window was eight days longer. At the same 31-day mark, the total was already 53 to 37. Of the 85 applicants outside Greater New York, 56 said they were open to exploring a local chapter. That is a starting point for a small pilot, not a count of people who have committed to run one.' },
    { type: 'timing' },
    { type: 'heading', text: 'People want to learn by doing useful work' },
    { type: 'paragraph', text: 'Applicants described building tools that nonprofit staff could use, helping people find services and passing on digital skills. Hands-on practice showed up in 27% of motivation answers from 2026 cohort applicants and 44% from 2027 cohort applicants.' },
    { type: 'motivation' },
    { type: 'heading', text: 'Make the first step easier' },
    { type: 'paragraph', text: 'Of 75 optional comments from the newer pool, 15 mentioned remote participation, travel, meeting in person or time zones. A small first task, a way to contribute without a live meeting and a project mentor are ideas worth testing. Applications tell us about interest, not how many people will join or stay.' },
    { type: 'paragraph', text: 'These comparisons use unique applicants. The forms were worded differently, and motivation themes can overlap, so the numbers describe patterns in what applicants wrote rather than changes in what every applicant valued.' },
    { type: 'paragraph', text: 'Source: Data Diplomats application questionnaires for the 2026 and 2027 cohorts. Applicant-level records are private.' },
    { type: 'report' },
  ],
};
