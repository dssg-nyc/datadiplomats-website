import { APPLICANT_STORY_SLUG } from './impactRoutes';

export default {
  slug: APPLICANT_STORY_SLUG,
  socialImage: '/images/social/applicant-pool-2026.png',
  title: 'The Tech Volunteer Boom: Data Diplomats’ Applicant Pool More Than Triples',
  tint: 'orange',
  kicker: 'Applicant research',
  dek: 'Applications to a New York nonprofit rose from 37 to 134. The newer applicant pool reached far beyond Greater New York, and its answers offer clues about what people want from hands-on nonprofit tech work.',
  description: 'Data Diplomats’ applicant pool rose from 37 to 134. See where people said they were based, what they wanted to build, and how nonprofits could make volunteering easier to start.',
  chapters: [
    {
      key: 'growth', label: 'The jump', title: 'From 37 to 134 applicants',
      paragraphs: [
        'Data Diplomats starts from a clear premise: its members are community organizers first and human-centered technologists second. The New York nonprofit trains volunteers to put data science to work with mission-driven organizations. Its applicant pool more than tripled between the two cohorts: from 37 unique applicants for 2026 to 134 for 2027, up 262%.',
      ],
    },
    {
      key: 'timing', label: 'The late surge', title: 'The newer pool pulled ahead late',
      paragraphs: [
        'Recorded submissions for the 2027 cohort spanned 39 days, counting the first and last days. For 2026, they spanned 31 days. Both pools had reached 31 applicants by day 28. By day 31, the newer pool had reached 53, compared with 37 in 2026. It was already ahead before the eight additional days of recorded submissions.',
      ],
    },
    {
      key: 'reach', label: 'The reach', title: 'More people in New York, and more beyond it',
      paragraphs: [
        'All 37 applicants for 2026 reported being in Greater New York. For 2027, 45 said they were in Greater New York, 85 (63%) said they were outside it, and four (3%) answered “Maybe” to whether they were in Greater New York.',
        'Of those 85 outside Greater New York, 56 said they were interested in starting a local chapter. That is a starting point for a pilot, not a count of people committed to running one.',
      ],
    },
    {
      key: 'world', label: 'The map', title: 'An early look at where people were based',
      paragraphs: [
        'An earlier planning snapshot covered 106 unique applicants. The team estimated locations for 89: 49 in the United States, 18 in South Asia, eight in Europe and Turkey, five in Canada and other parts of the Americas, five in East Asia and Oceania, and four in Africa. The other 17 were unplaced. This is not a map of all 134 applicants.',
      ],
    },
    {
      key: 'employment', label: 'Employment', title: 'The newer pool was nearly evenly split',
      paragraphs: [
        'Asked whether they were currently employed, 65 (49%) of the 134 applicants said no, 62 (46%) said yes, and seven (5%) answered maybe.',
      ],
    },
    {
      key: 'affiliations', label: 'Affiliations', title: 'Applicants named campuses and workplaces',
      paragraphs: [
        'Applicants listed affiliations with 63 educational institutions, including Columbia University, UC Berkeley, the London School of Economics, Addis Ababa University and IIT Madras.',
        'They named 41 workplace affiliations, including Google, Microsoft, Anthropic, JPMorganChase and Citigroup. These are self-reported ties rather than verified employment or institutional endorsements.',
      ],
    },
    {
      key: 'motivation', label: 'The work', title: 'People wanted to learn by doing useful work',
      paragraphs: [
        'Learning or career development was the most common theme in the newer cohort: 68% of answers mentioned it, compared with 54% in 2026. Hands-on building or applied practice appeared in 44% of newer answers, up from 27%.',
        'Public or nonprofit benefit appeared in 62%, compared with 54%. Learning from or building with peers rose from 19% to 32%. In the newer pool, 27% used language about responsible or accessible AI, data or technology.',
        'The prompts differed and themes can overlap. These are patterns in what people wrote, not rankings or proof of how individual preferences changed.',
      ],
    },
    {
      key: 'affiliation-motivation', label: 'Goals by affiliation', title: 'Hands-on work and public benefit showed the clearest gaps',
      paragraphs: [
        'Among the 75 applicants who listed only a college or university, 55% mentioned hands-on building or practice and 72% mentioned a public or nonprofit benefit. Among the 36 who listed only a company, the shares were 28% and 44%, respectively.',
        'Affiliations were self-reported, not proof of current enrollment or full-time work. Few applicants in either group explicitly said they wanted to lead a project, so the answers do not establish a difference in who wants to lead.',
      ],
    },
  ],
  closing: 'A small first task, a project mentor and a way to contribute without a live meeting could make it easier for volunteers to join from different places or work on different schedules. The chapter responses offer a reason to test a local pilot. Whether these ideas lead to more useful tools for nonprofits will depend on what volunteers and community partners can build together.',
};
