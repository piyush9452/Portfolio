// Source of truth: Piyush's résumé. Most recent role first.

export const experience = [
  {
    role: 'Frontend / Full-Stack Engineer',
    company: 'OmniMarketX',
    period: 'May 2026 — Nov 2026',
    location: 'Kuala Lumpur, Malaysia · Remote',
    current: false,
    summary: 'Front-end and full-stack work on a social prediction-market platform at a Malaysia-based startup.',
    points: [
      'Built and maintained Next.js (App Router) and TypeScript interfaces for the platform.',
      'Developed social and creator features: activity feed, groups, leaderboards with follows, posts and market creation.',
      'Structured API data flows with Axios and TanStack Query in a reusable service → hook → page pattern.',
      'Collaborated with product and backend engineers on feature specs, API contracts and releases.',
    ],
    tags: ['Next.js', 'TypeScript', 'TanStack Query', 'Axios', 'Remote team'],
  },
  {
    role: 'Web Development Trainee & Team Manager',
    company: 'SIMTRAK',
    period: 'Feb 2025 — Jul 2026',
    location: 'Remote',
    current: false,
    summary: 'A dual role — leading a development team while building full-stack features myself.',
    points: [
      'Led the team: assigning tasks, mentoring members, reviewing code and tracking delivery.',
      'Acted as the point of contact between management and developers to clarify requirements and timelines.',
      'Developed full-stack features across React.js interfaces, Node.js/Express.js APIs and MongoDB integration.',
      'Improved application performance, bug-fixing efficiency and system structure in Agile sprints.',
    ],
    recognition: ['Annual Commitment Award (May 2026)', 'Trainee of the Month (June 2025)'],
    tags: ['Team leadership', 'Mentoring', 'Code review', 'React', 'Node.js', 'MongoDB'],
  },
];

// The role shown in the hero and About facts: the current one, else the latest.
export const latestRole = experience.find((e) => e.current) ?? experience[0];

export const education = {
  degree: 'B.Tech, Computer Science & Engineering',
  school: 'Medicaps University, Indore',
  period: '2024 — 2028 (expected)',
};
