
import { APPLICANT_STORY_SLUG } from './impactRoutes';

export default {
  slug: APPLICANT_STORY_SLUG,
  socialImage: '/images/social/applicant-pool-2026.png',
  title: 'Our applicant pool more than tripled in a year',
  tint: 'orange',
  kicker: 'Applicant research',
  dek: 'Applications to Data Diplomats, a New York nonprofit, more than tripled. The pool suggests real appetite for practical civic tech. The challenge is giving that appetite a useful place to go.',
  description: 'Data Diplomats’ applicant pool rose from 37 to 134. See where people said they were based, what they wanted to build, and how nonprofits could make volunteering easier to start.',
  chapters: [
    {
      key: 'growth', label: 'The jump', title: 'From 37 to 134 applicants',
      paragraphs: [
        'The clearest number in this story is the simplest: how many people want to do the work. Data Diplomats is a New York nonprofit. Its volunteers are community organizers first and human-centered technologists second. That order matters. You have to understand whose problem you are solving before you decide what to build.',
        'For the 2026 cohort, 37 people applied. For 2027, 134 did, a 262% rise in unique applicants. One nonprofit’s application forms are hardly a global census. Still, they make a case for giving more people a practical way into nonprofit tech.',
      ],
    },
    {
      key: 'timing', label: 'The late surge', title: 'Eight extra days tell only part of the story',
      paragraphs: [
        'A longer window is a tempting explanation. The 2027 cycle recorded submissions over 39 days, counting the first and last day. The 2026 cycle covered 31. But compare the same point on each calendar. On day 28, both pools had 31 applicants. By day 31, the newer pool led 53 to 37. The extra days added to the total. They did not create the lead.',
      ],
    },
    {
      key: 'reach', label: 'The reach', title: 'New York grew, and the map got bigger',
      paragraphs: [
        'All 37 applicants in 2026 reported living in Greater New York. In 2027, the local count rose to 45. The bigger change lay elsewhere: 85 people (63%) lived outside the metro area, and four (3%) answered “Maybe” when asked if they lived in Greater New York.',
        'Of the 85 applicants outside Greater New York, 56 said they were interested in starting a local chapter. That is enough reason to run a pilot. It is far too early to count chapter chairs.',
      ],
    },
    {
      key: 'world', label: 'The map', title: 'A first look beyond the city',
      paragraphs: [
        'An earlier planning snapshot covered 106 unique applicants. The team estimated locations for 89 of them. The United States led with 49. South Asia followed with 18, then Europe and Turkey with eight, Canada and other parts of the Americas with five, East Asia and Oceania with five, and Africa with four. The remaining 17 could not be placed. Treat this map as an early sketch, not a portrait of all 134 applicants.',
      ],
    },
    {
      key: 'employment', label: 'Employment', title: 'There was no single route in',
      paragraphs: [
        'Asked whether they were currently employed, 65 of the 134 applicants (49%) said no. 62 (46%) said yes, and seven (5%) answered “Maybe.” The near-even split matters. A volunteer program built around one kind of working week may miss much of its audience.',
      ],
    },
    {
      key: 'affiliations', label: 'Affiliations', title: 'From lecture halls to office floors',
      paragraphs: [
        'Applicants named 63 educational institutions, including Columbia University, UC Berkeley, the London School of Economics, Addis Ababa University and IIT Madras. They also named 41 workplaces, including Google, Microsoft, Anthropic, JPMorganChase and Citigroup.',
        'A name on a form is a self-reported tie. It is not a verified job or an institutional endorsement. The range is the point: no single campus or industry defines the pool.',
      ],
    },
    {
      key: 'motivation', label: 'The work', title: 'A chance to learn, and something worth building',
      paragraphs: [
        'Learning or career development remained the most common theme. It appeared in 68% of the 2027 answers, up from 54% in 2026. Hands-on building rose the most, from 27% to 44%. Applicants wanted room to learn, and a real problem to learn on.',
        'Public or nonprofit benefit came up in 62% of answers, up from 54%. Learning from or building with peers rose from 19% to 32%. In the newer pool, 27% used language about responsible or accessible AI, data or technology. Prompts differed between years, and themes can overlap. These figures describe what applicants wrote. They do not rank priorities, and they do not show that anyone changed their mind.',
      ],
    },
    {
      key: 'affiliation-motivation', label: 'Goals by affiliation', title: 'Hands-on work and public benefit showed the clearest gaps',
      paragraphs: [
        'Among the 75 applicants who listed only a college or university, 55% mentioned hands-on building or practice, and 72% mentioned a public or nonprofit benefit. Among the 36 who listed only a company, the shares were 28% and 44%.',
        'The gap reflects what the two groups wrote. It is not a verdict on students or professionals. A self-reported campus or company tie does not prove current enrollment or full-time work. Too few applicants in either group explicitly wanted to lead a project to compare that goal.',
      ],
    },
  ],
  closingTitle: 'Who gets to build, and who gets help?',
  closingParts: [
    {
      text: 'U.S. tech employers announced more job cuts through November 2026 than they did over the same stretch in 2025.',
      href: 'https://www.challengergray.com/blog/challenger-report-november-2026-job-cut-plans-rise-71/',
    },
    {
      text: " If you're young and trying to get your first foothold in tech, ",
      href: 'https://www.nuinfoinstitute.org/publications-1/ai-and-job-loss',
    },
    {
      text: "it's easy to get disillusioned",
      href: 'https://www.surveymonkey.com/curiosity/cnbc-ai-work-survey-may-2026/',
    },
    { text: " before you've had a chance to build anything that matters to you." },
    {
      text: ' Meanwhile, nonprofit teams are facing more demand, harder-to-get funding and deeper burnout.',
      href: 'https://cep.org/wp-content/uploads/2026/05/CEP%5FState%5Fof%5FNonprofits%5F2026%5FFNL.pdf',
    },
    { text: ' Our ' },
    { text: 'Data Diplomat program', href: 'https://www.datadiplomats.org/' },
    {
      text: ' brings those two problems together: young technologists get training, feedback and a real project to learn on, and nonprofit partners get technical help on a problem they choose. A bigger applicant pool tells us people want in. The growth worth counting is more people getting a start in tech and more nonprofits getting tools that make the work easier.',
    },
  ],
};
