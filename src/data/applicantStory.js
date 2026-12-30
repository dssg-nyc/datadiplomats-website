
import { APPLICANT_STORY_SLUG } from './impactRoutes';

const SRC = {
  chronicle: 'https://www.philanthropy.com/article/foundation-coffers-are-full-as-pressure-mounts-to-increase-giving',
  cambridge: 'https://publishedresearch.cambridgeassociates.com/wp-content/uploads/2026/03/2026-03-Endowments-Quarterly-4Q2025-Data.pdf',
  fortuneFoundations: 'https://fortune.com/2026/09/26/foundations-nonprofit-crisis-endowment-giving/',
  fortuneCep: 'https://fortune.com/2026/05/14/nonprofit-surging-demand-trump-administration-cuts-ceo-burnout/',
  umd: 'https://dgi.umd.edu/sites/default/files/2026-08/The%20State%20of%20Volunteer%20Engagement%20ADA.docx.pdf',
};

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
        [
          { text: 'Private wealth keeps piling up in foundations and endowments. Foundation assets reached about $1.68 trillion at the end of 2025, up from $1.46 trillion at the end of 2023, according to FoundationMark data reported by ' },
          { text: 'The Chronicle of Philanthropy', href: SRC.chronicle },
          { text: '. Endowments had a strong year too: the median institution in a 394-institution survey returned 14.5% in calendar 2025, per ' },
          { text: 'Cambridge Associates', href: SRC.cambridge },
          { text: '.' },
        ],
        [
          { text: 'The money that reaches social services moves more slowly. Foundation giving rose 3% after inflation in 2025, and foundations gave $117 billion of the $617 billion donated to charity, about one dollar in five, per ' },
          { text: 'Fortune', href: SRC.fortuneFoundations },
          { text: '. Nominal assets rose about 15% between 2023 and 2025, so the two figures are not directly comparable. Still, the direction is clear. Nearly three in four nonprofit CEOs told the Center for Effective Philanthropy that cuts to major programs had increased demand for their services, per ' },
          { text: 'Fortune', href: SRC.fortuneCep },
          { text: '.' },
        ],
        'The opportunity sits in the middle: turning volunteer interest into skilled, scoped work that nonprofits can absorb. Our applicant data cannot measure that gap, and it does not claim to. It can show whether people who want to do the work exist, and what they ask for.',
        'For the 2026 cohort, 37 people applied. For 2027, 134 did, a 262% rise in unique applicants. One nonprofit’s application forms are hardly a global census. Still, they make a case for giving more people a practical way into nonprofit tech.',
        'What it means. For funders, the jump suggests interest can outrun the programs built to absorb it, so placement capacity may deserve money as much as recruitment does. For technologists, the pool is a ready supply of people who want practice on real problems. For readers, 37 and 134 come from one program. Treat the jump as a signal, not a trend.',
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
        [
          { text: 'The gap is national, and the research says so. A ' },
          { text: 'Do Good Institute report', href: SRC.umd },
          { text: ', based on a 2022 survey of 1,210 nonprofit leaders, found that 46.8% called recruiting enough volunteers a “big problem,” up from 29% in 2003. Local chapters look like a low-cost way to answer a national shortage, if each one starts with a partner and a project. Whether applicants will show up is still an open question for the pilot.' },
        ],
        'What it means. For funders, a chapter model spreads risk: a weak chapter costs less than a weak national program. For technologists, the map points to local partners who need help now, not only to a central pipeline. For readers, 56 expressions of interest are intent, not turnout.',
      ],
    },
    {
      key: 'world', label: 'The map', title: 'A first look beyond the city',
      paragraphs: [
        'An earlier planning snapshot covered 106 unique applicants. The team estimated locations for 89 of them. The United States led with 49. South Asia followed with 18, then Europe and Turkey with eight, Canada and other parts of the Americas with five, East Asia and Oceania with five, and Africa with four. The remaining 17 could not be placed. Treat this map as an early sketch, not a portrait of all 134 applicants.',
        'We found no comparable applicant data for other regions, so we cannot test whether this pattern holds beyond the United States. The pool is global, but the nonprofits that need help are local. That mismatch is where the work is.',
        'What it means. For funders, reaching beyond the U.S. likely requires local partners to host the work, not remote volunteers to replace them. For technologists, a global pool offers talent, but local context decides what gets built. For readers, a map of 89 placed applicants is a sketch.',
      ],
    },
    {
      key: 'employment', label: 'Employment', title: 'There was no single route in',
      paragraphs: [
        'Asked whether they were currently employed, 65 of the 134 applicants (49%) said no. 62 (46%) said yes, and seven (5%) answered “Maybe.” The near-even split matters. A volunteer program built around one kind of working week may miss much of its audience.',
        [
          { text: 'Two shocks are running in parallel. About 30% of nonprofits surveyed by the Center for Effective Philanthropy had cut staff since January 2025, and 36% had seen reduced federal funding, per ' },
          { text: 'Fortune', href: SRC.fortuneCep },
          { text: '. Our data cannot say whether the two are connected, and we do not assume they are.' },
        ],
        'What it means. For funders, roles that fit between jobs, such as short, scoped projects that build a portfolio, may return more than a year-long commitment. For technologists, design for schedules that change. For readers, this is a snapshot of one cohort, not a labor-market measure.',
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
        [
          { text: 'The skills signal matches what nonprofits say they lack. In the same ' },
          { text: 'Do Good Institute survey', href: SRC.umd },
          { text: ', 35.4% of nonprofit CEOs called finding volunteers with the necessary skills a “big problem” in 2022, up from 18% in 2019. The rise in hands-on building, from 27% to 44%, fits that gap. The two surveys measure different people, so this is a match, not proof.' },
        ],
        'What it means. For funders, skills-based volunteering may buy more capacity per dollar than general volunteering. For technologists, hands-on demand is demand for real projects with real users. For readers, these are stated motives, not outcomes.',
      ],
    },
    {
      key: 'affiliation-motivation', label: 'Goals by affiliation', title: 'Hands-on work and public benefit showed the clearest gaps',
      paragraphs: [
        'Among the 75 applicants who listed only a college or university, 55% mentioned hands-on building or practice, and 72% mentioned a public or nonprofit benefit. Among the 36 who listed only a company, the shares were 28% and 44%.',
        'The gap reflects what the two groups wrote. It is not a verdict on students or professionals. A self-reported campus or company tie does not prove current enrollment or full-time work. Too few applicants in either group explicitly wanted to lead a project to compare that goal.',
        'What it means. Campuses look like the natural source of hands-on builders. The company group leans less toward building and public benefit, which suggests workplace volunteers may need offers scoped to fit a working week. We did not find a verifiable source on workplace volunteers’ motives, so treat that point as a hypothesis for the team to test.',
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
