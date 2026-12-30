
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
  title: 'Our applicant pool more than tripled in a year',
  tint: 'orange',
  kicker: 'Applicant research',
  dek: 'Applications to Data Diplomats, a New York nonprofit, more than tripled. That suggests real appetite for practical civic tech.',
  description: 'Data Diplomats’ applicant pool rose from 37 to 134. See where people said they were based, what they wanted to build, and how nonprofits could make volunteering easier to start.',
  chapters: [
    {
      key: 'growth', label: 'The jump', title: 'Wealth and demand, and a pool that grew from 37 to 134',
      paragraphs: [
        [
          { text: 'Foundation assets reached $1.8 trillion in 2025, up from $653 billion in 2010, according to FoundationMark data reported by ' },
          { text: 'Financial Planning', href: SRC.financialPlanning },
          { text: ' in June 2026. Foundations gave $117 billion in 2025, up 3% after inflation, per ' },
          { text: 'Giving USA 2026', href: SRC.givingUsa },
          { text: '. The newest full-year figures cover 2025. Nearly three in four nonprofit CEOs say cuts have raised demand for their services, per ' },
          { text: 'Fortune', href: SRC.fortune },
          { text: '. The opportunity sits in turning volunteer interest into skilled, scoped work nonprofits can absorb. Our data cannot measure that gap; it shows who wants to work.' },
        ],
        'For 2026, 37 people applied. For 2027, 134 did, a 262% rise. One nonprofit’s application forms are hardly a global census. Still, they make a case for a practical way into nonprofit tech.',
      ],
    },
    {
      key: 'timing', label: 'The late surge', title: 'Eight extra days tell only part of the story',
      paragraphs: [
        'The 2027 cycle ran 39 days against 31, but the extra days did not create the lead. On day 28, both pools had 31 applicants. By day 31, the newer pool led 53 to 37.',
      ],
    },
    {
      key: 'reach', label: 'The reach', title: 'New York grew, and the map got bigger',
      paragraphs: [
        'All 37 applicants in 2026 lived in Greater New York. In 2027, 85 of 134 (63%) lived outside it.',
        [
          { text: 'A 2023 ' },
          { text: 'Do Good Institute report', href: SRC.umd },
          { text: ' found that 46.8% of nonprofit CEOs called recruiting enough volunteers a “big problem” in 2022, up from 29% in 2003.' },
        ],
      ],
    },
    {
      key: 'world', label: 'The map', title: 'A first look beyond the city',
      paragraphs: [
        'The team placed 89 of an earlier 106 applicants. The United States led with 49, then South Asia with 18. Treat this as a sketch. We lack comparable data for other regions. The pool is global, but the nonprofits that need help are local.',
      ],
    },
    {
      key: 'employment', label: 'Employment', title: 'There was no single route in',
      paragraphs: [
        'Asked whether they were currently employed, 65 of the 134 applicants (49%) said no, 62 (46%) said yes, and seven (5%) answered “Maybe.” A program built around one working week may miss much of its audience.',
        [
          { text: 'About 30% of nonprofits surveyed by the ' },
          { text: 'Center for Effective Philanthropy', href: SRC.fortune },
          { text: ' cut staff after January 2025, and 36% lost federal funding. We cannot say whether those connect.' },
        ],
      ],
    },
    {
      key: 'affiliations', label: 'Affiliations', title: 'From lecture halls to office floors',
      paragraphs: [
        'Applicants named 63 educational institutions and 41 workplaces. These are self-reported ties. No single campus or industry defines the pool.',
      ],
    },
    {
      key: 'motivation', label: 'The work', title: 'A chance to learn, and something worth building',
      paragraphs: [
        'Hands-on building rose from 27% to 44%. In the newer pool, 27% used language about responsible or accessible AI, data or technology.',
        [
          { text: 'The rise fits a ' },
          { text: 'Do Good Institute finding', href: SRC.umd },
          { text: ' that 35.4% of nonprofit CEOs called skilled volunteers a “big problem” in 2022, up from 18% in 2019.' },
        ],
      ],
    },
    {
      key: 'affiliation-motivation', label: 'Goals by affiliation', title: 'The clearest gaps',
      paragraphs: [
        'College-only applicants mentioned hands-on building at 55% and public benefit at 72%. Company-only applicants: 28% and 44%. These are self-reported ties. We can’t say why the two groups differ. The data shows the gap, not its cause.',
        [
          { text: 'For funders: Interest may outrun the programs built to absorb it, so placement capacity deserves money as much as recruitment. Foundations are also signaling more giving: 44% of the 542 foundations in a ' },
          { text: 'Candid survey', href: SRC.candid },
          { text: ' expect giving to rise in 2026, though that survey had an 8% response rate.' },
        ],
        'For technologists: The pool is a ready supply of people who want real problems, and hands-on building is what they asked for. Skills-based projects match a gap nonprofits report: 35.4% of nonprofit CEOs called skilled volunteers a big problem in 2022. Short, scoped roles suit people between jobs, and tools should assume schedules change.',
      ],
    },
  ],
  closingTitle: 'Fund what comes next',
  closingParts: [
    { text: 'In one year, our applicant pool grew from 37 people to 134. It also reached well past New York, and by day 31 of the newer cycle it already led the older pool 53 to 37. More applicants came ready to build: hands-on work rose from 27% to 44%. ' },
    { text: 'If applications grew by just half next year, about 200 people would be ready to put their skills to work for nonprofits. That is an illustration, not a forecast. ' },
    { text: 'The talent is here, and the need is growing. What turns one into the other is funding for training, mentorship and real projects. We are looking for endowments and funders to build that with us. ' },
    { text: 'Back Data Diplomats now', href: SRC.give },
    { text: ', while the momentum is building, and help turn our largest applicant pool into lasting capacity for the nonprofits that communities rely on.' },
  ],
};
