type Presentation = {
  title: string;
  event?: string;
  attribution?: string;
  date: string;
  dateLabel: string;
  year: number;
  type: 'Invited' | 'Conference' | 'Workshop' | 'Working Group' | 'Panel';
  url?: string;
};

export const presentations: readonly Presentation[] = [
  {
    title: 'Global Careers Workshop Series / Returning Home Workshop Series - South Korea Focus',
    attribution: 'International Career Programs by University of Illinois Urbana-Champaign Career Center',
    year: 2026,
    date: '2026-11-05',
    dateLabel: 'Nov 5, 2026',
    type: 'Workshop',
  },
  {
    title: 'Semiconductor and Energy Security in the Age of AI: From Technology Competition to Industrial Resilience',
    event: 'Second 2026 KAIST Nuclear and Quantum Engineering Colloquium',
    year: 2026,
    date: '2026-10-13',
    dateLabel: 'Oct 13, 2026',
    type: 'Invited',
  },
  {
    title: 'Semiconductor Security and Resilience: A Preference-Based Allocation Framework',
    event: 'Semiconductor Power Play, STEPI Korea–Taiwan Joint Conference',
    year: 2026,
    date: '2026-07-15',
    dateLabel: 'Jul 15, 2026',
    type: 'Conference',
  },
  {
    title: 'Semiconductor Foundry Capacity Allocation and Product-Mix Strategy',
    event: '2026 Joint Spring Conference',
    year: 2026,
    date: '2026-06-05',
    dateLabel: 'Jun 5, 2026',
    type: 'Conference',
  },
  {
    title: 'Lessons Learned from Contract Manufacturing',
    event: 'Synthetic Biology Policy Platform, National Biotechnology Policy Research Center',
    year: 2024,
    date: '2024-08-08',
    dateLabel: 'Aug 8, 2024',
    type: 'Working Group',
  },
  {
    title: 'Current and Future of Semiconductors in the Automotive Industry',
    event: 'Mobility, Automotive and Transport Value Chain Working Group, Georgetown University',
    year: 2024,
    date: '2024-07-22',
    dateLabel: 'Jul 22, 2024',
    type: 'Working Group',
  },
  {
    title: 'Smart City Future of Mobility System',
    event: 'Architecture Guest Lecture, Hanyang University',
    year: 2021,
    date: '2021-11-23',
    dateLabel: 'Nov 23, 2021',
    type: 'Invited',
  },
];
