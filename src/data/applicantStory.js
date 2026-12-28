import { APPLICANT_STORY_SLUG } from './impactRoutes';

export default {
  slug: APPLICANT_STORY_SLUG,
  socialImage: '/images/social/applicant-pool-2026.png',
  title: 'The Tech Volunteer Boom: Global Demand for Nonprofit Tech Surges',
  tint: 'orange',
  kicker: 'Applicant research',
  dek: 'Applications to a New York nonprofit more than tripled. The numbers suggest an appetite for practical civic tech. The challenge is giving that appetite somewhere useful to go.',
  description: 'Data Diplomats’ applicant pool rose from 37 to 134. See where people said they were based, what they wanted to build, and how nonprofits could make volunteering easier to start.',
  chapters: [
    {
      key: 'growth', label: 'The jump', title: 'From 37 to 134 applicants',
      paragraphs: [
        'The most telling number in a tech story is sometimes the number of people who want to do the work. Data Diplomats, a New York nonprofit, starts from a simple premise: its volunteers are community organizers first and human-centered technologists second. The order matters. You have to know whose problem you are solving before you decide what to build.',
        'For the 2026 cohort, 37 people applied. For 2027, 134 did, a rise of 262% in unique applicants. One nonprofit’s application forms are hardly a global census. Still, they make a case for giving more people a practical way into nonprofit tech.',
      ],
    },
    {
      key: 'timing', label: 'The late surge', title: 'Eight extra days tell only part of the story',
      paragraphs: [
        'A longer window makes for a tempting explanation. Recorded submissions in the 2027 cycle spanned 39 days, counting the first and last days, against 31 for 2026. Look at the same point on both calendars, though. The pools were tied at 31 applicants on day 28. By day 31, the newer pool was already ahead, 53 to 37. The extra days added to the tally; they did not create the lead.',
      ],
    },
    {
      key: 'reach', label: 'The reach', title: 'New York grew, and the map got bigger',
      paragraphs: [
        'All 37 applicants for 2026 reported being in Greater New York. In the next cycle, the local tally rose to 45. The bigger change was elsewhere: 85 people (63%) said they were outside the metro area, and four (3%) answered “Maybe” when asked if they were in Greater New York.',
        'Of the 85 outside Greater New York, 56 said they were interested in starting a local chapter. That is enough reason to try a pilot. It is much too early to count chapter chairs.',
      ],
    },
    {
      key: 'world', label: 'The map', title: 'A first look beyond the city',
      paragraphs: [
        'In an earlier planning snapshot of 106 unique applicants, the team could estimate locations for 89. The United States led with 49, followed by South Asia (18), Europe and Turkey (eight), Canada and other parts of the Americas (five), East Asia and Oceania (five), and Africa (four). The other 17 were unplaced. Treat the map as an early sketch, not a portrait of all 134 applicants.',
      ],
    },
    {
      key: 'employment', label: 'Employment', title: 'There was no single route in',
      paragraphs: [
        'Asked whether they were currently employed, 65 of the 134 applicants (49%) said no, 62 (46%) said yes, and seven (5%) answered “Maybe.” The near-even split is a useful reminder: a volunteer programme built around just one kind of working week may miss much of its audience.',
      ],
    },
    {
      key: 'affiliations', label: 'Affiliations', title: 'From lecture halls to office floors',
      paragraphs: [
        'Applicants named 63 educational institutions, among them Columbia University, UC Berkeley, the London School of Economics, Addis Ababa University and IIT Madras. They also named 41 workplace affiliations, including Google, Microsoft, Anthropic, JPMorganChase and Citigroup.',
        'A name on a form is a self-reported tie, not a verified job or an institutional endorsement. The range is the point: no single campus or industry defines the pool.',
      ],
    },
    {
      key: 'motivation', label: 'The work', title: 'A chance to learn, and something worth building',
      paragraphs: [
        'Learning or career development remained the most common theme, appearing in 68% of the newer answers, against 54% in 2026. The demand for practice stood out: hands-on building appeared in 44%, up from 27%. People wanted room to learn and a real problem to learn on.',
        'Public or nonprofit benefit came up in 62%, against 54%, and learning from or building with peers went from 19% to 32%. In the newer pool, 27% used language about responsible or accessible AI, data or technology. The prompts differed and the themes can overlap. These are patterns in what applicants wrote, not rankings or proof that individuals changed their minds.',
      ],
    },
    {
      key: 'affiliation-motivation', label: 'Goals by affiliation', title: 'Hands-on work and public benefit showed the clearest gaps',
      paragraphs: [
        'Among the 75 applicants who listed only a college or university, 55% mentioned hands-on building or practice and 72% mentioned a public or nonprofit benefit. Among the 36 who listed only a company, the shares were 28% and 44%, respectively.',
        'That is a difference in what the two groups wrote, not a verdict on students and professionals. A self-reported campus or company tie proves neither current enrollment nor full-time work. Too few people in either group explicitly said they wanted to lead a project to draw a comparison on that front.',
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
