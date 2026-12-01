export interface ExperienceEntry {
  title: string;
  company: string;
  detail: string;
  start: string;
  end?: string;
}

// Dates use YYYY-MM. An omitted end date means the role is ongoing.
export const experienceEntries: readonly ExperienceEntry[] = [
  {
    title: 'Sample role A',
    company: 'Oakline Studio',
    detail: 'Built reusable components for an internal dashboard and improved its keyboard navigation.',
    start: '2021-01',
    end: '2022-05',
  },
  {
    title: 'Sample role B',
    company: 'Northbank Labs',
    detail: 'Developed reporting views and helped connect the frontend to a shared API.',
    start: '2022-09',
    end: '2024-04',
  },
  {
    title: 'Sample role C',
    company: 'Cedar Peak Software',
    detail: 'Built a customer onboarding flow and maintained the component library used across the product.',
    start: '2024-05',
    end: '2025-12',
  },
];

function monthNumber(date: string): number {
  const [year, month] = date.split('-').map(Number);
  return year * 12 + month - 1;
}

export function buildExperienceTimeline(entries: readonly ExperienceEntry[], now = new Date()) {
  const currentMonth = now.getFullYear() * 12 + now.getMonth();
  const roles = entries.map((entry) => ({
    ...entry,
    first: monthNumber(entry.start),
    last: entry.end ? monthNumber(entry.end) : currentMonth,
  })).sort((a, b) => a.first - b.first);

  const months = [...new Set(roles.flatMap(({ first, last }) =>
    Array.from({ length: last - first + 1 }, (_, offset) => first + offset),
  ))].sort((a, b) => a - b);

  const lastPosition = Math.max(0, months.length - 1);
  const years = [...new Set(months.map((month) => Math.floor(month / 12)))].reverse();
  const stops = months.filter((month, index) => {
    const next = months[index + 1];
    return next === undefined || roles.some(({ first, last }) =>
      (month >= first && month <= last) !== (next >= first && next <= last),
    );
  });

  return { roles, months, lastPosition, years, stops };
}
