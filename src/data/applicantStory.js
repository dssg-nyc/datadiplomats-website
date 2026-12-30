
import { APPLICANT_STORY_SLUG } from './impactRoutes';

const SRC = {
  financialPlanning: 'https://www.financial-planning.com/news/foundation-assets-keep-growing-amid-tax-threats',
  givingUsa: 'https://givingusa.org/giving-usa-charitable-giving-rose-to-617-20-billion-in-2025-surpassing-the-600-billion-mark-for-the-first-time/',
  fortune: 'https://fortune.com/2026/05/14/nonprofit-surging-demand-trump-administration-cuts-ceo-burnout/',
  umd: 'https://dgi.umd.edu/sites/default/files/2026-08/The%20State%20of%20Volunteer%20Engagement%20ADA.docx.pdf',
  candid: 'https://candid.org/blogs/foundation-payout-rate-giving-forecast/',
  give: 'https://www.datadiplomats.org/give',
};

export default {
  slug: APPLICANT_STORY_SLUG,
  socialImage: '/images/social/applicant-pool-2026.png',
  title: 'Our Applicant Pool More Than Tripled In a Year',
  tint: 'orange',
  kicker: 'Applicant research',
  dek: 'Applications to Data Diplomats, a New York nonprofit, more than tripled between the 2026 and 2027 cohorts. The increase points to real demand for practical civic technology work.',
  description: 'Data Diplomats’ applicant pool rose from 37 to 134. See where people said they were based, what they wanted to build, and how nonprofits could make volunteering easier to start.',
  chapters: [
    {
      key: 'growth', label: 'The jump', title: 'Wealth And Demand, And a Pool That Grew From 37 To 134',
      paragraphs: [
        [
          { text: 'Foundation assets reached $1.8 trillion in 2025, up from $653 billion in 2010, according to FoundationMark data reported by ' },
          { text: 'Financial Planning', href: SRC.financialPlanning },
          { text: ' in June 2026. Foundations gave $117 billion in 2025, a rise of 3% after inflation, according to ' },
          { text: 'Giving USA 2026', href: SRC.givingUsa },
          { text: '. These are the newest full-year figures. Nearly three in four nonprofit CEOs say cuts to major programs have increased demand for their services, according to a ' },
          { text: 'Center for Effective Philanthropy survey reported by Fortune', href: SRC.fortune },
          { text: '. Asset growth and giving growth are measured differently, so the two figures cannot be compared directly. The opportunity lies in turning volunteer interest into skilled, scoped work that nonprofits can absorb.' },
        ],
        'The 2026 cohort included 37 applicants. The 2027 cohort included 134, a rise of 262%. One nonprofit’s application forms are hardly a global census. They do show that interest in a practical volunteer program can grow quickly.',
      ],
    },
    {
      key: 'timing', label: 'The late surge', title: 'Eight Extra Days Tell Only Part Of the Story',
      paragraphs: [
        'The 2027 cycle ran 39 days against 31 for 2026, but the extra days did not create the lead. On day 28, both pools had 31 applicants. By day 31, the newer pool led 53 to 37.',
      ],
    },
    {
      key: 'reach', label: 'The reach', title: 'New York Grew, And the Map Got Bigger',
      paragraphs: [
        'All 37 applicants in 2026 lived in Greater New York. In 2027, 85 of 134 applicants, or 63%, lived outside the metro area.',
        [
          { text: 'A 2023 ' },
          { text: 'Do Good Institute report', href: SRC.umd },
          { text: ' found that 46.8% of nonprofit CEOs called recruiting enough volunteers a “big problem” in 2022, up from 29% in 2003.' },
        ],
      ],
    },
    {
      key: 'world', label: 'The map', title: 'A First Look Beyond the City',
      paragraphs: [
        'The team placed 89 of an earlier 106 applicants. The United States accounted for 49 of them and South Asia for 18. This is an early sketch. We found no comparable applicant data for other regions. The pool is global, while the nonprofits that need help are local.',
      ],
    },
    {
      key: 'employment', label: 'Employment', title: 'There Was No Single Route In',
      paragraphs: [
        'Asked whether they were currently employed, 65 of the 134 applicants (49%) said no, 62 (46%) said yes, and seven (5%) answered “Maybe.” A program built around one working week will miss much of its audience.',
        [
          { text: 'About 30% of nonprofits surveyed by the ' },
          { text: 'Center for Effective Philanthropy', href: SRC.fortune },
          { text: ' cut staff after January 2025, and 36% saw federal funding reduced. The data cannot show whether these trends are connected.' },
        ],
      ],
    },
    {
      key: 'affiliations', label: 'Affiliations', title: 'From Lecture Halls To Office Floors',
      paragraphs: [
        'Applicants named 63 educational institutions and 41 workplaces. These names are self-reported. They do not confirm enrollment or employment, and no single campus or industry defines the pool.',
      ],
    },
    {
      key: 'motivation', label: 'The work', title: 'A Chance To Learn, And Something Worth Building',
      paragraphs: [
        'Hands-on building rose from 27% to 44% of applicants’ answers. In the newer pool, 27% used language about responsible or accessible AI, data or technology.',
        'The rise in hands-on answers may reflect the same skills gap that nonprofits describe in other surveys. The two sources measure different groups.',
      ],
    },
    {
      key: 'affiliation-motivation', label: 'Goals by affiliation', title: 'The Clearest Gaps',
      paragraphs: [
        'Among the 75 applicants who listed only a college or university, 55% mentioned hands-on building or practice, and 72% mentioned a public or nonprofit benefit. Among the 36 who listed only a company, the shares were 28% and 44%. These affiliations are self-reported, and we can’t say why the two groups differ.',
        [
          { text: 'For funders, interest may outpace the programs built to absorb it. Placement capacity deserves as much funding as recruitment does. Foundations also signal more giving: 44% of the 542 foundations in a ' },
          { text: 'Candid survey', href: SRC.candid },
          { text: ' expect giving to rise in 2026, although that survey drew an 8% response rate.' },
        ],
        [
          { text: 'For technologists, skills-based projects answer a gap that nonprofits report. In the ' },
          { text: 'Do Good Institute survey', href: SRC.umd },
          { text: ', 35.4% of nonprofit CEOs called finding skilled volunteers a big problem in 2022, up from 18% in 2019. Short, scoped roles also suit people between jobs.' },
        ],
      ],
    },
  ],
  closingTitle: 'Fund What Comes Next',
  closingParts: [
    { text: 'In one year, our applicant pool grew from 37 people to 134. It reached well beyond New York, and by day 31 of the newer cycle it already led the older pool 53 to 37. More applicants came ready to build, and mentions of hands-on work rose from 27% to 44%. ' },
    { text: 'If applications grew by half again next year, the pool would reach about 200 people. That projection assumes the program keeps its current appeal, and two cohorts are too few to establish a trend. ' },
    { text: 'The people are ready. The need is growing, and the missing piece is funding for training, mentorship and real projects. Endowments and funders can help build that capacity now. ' },
    { text: 'Learn how to give at the Data Diplomats Give page', href: SRC.give },
    { text: '.' },
  ],
};
