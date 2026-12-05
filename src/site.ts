export const linkedin = 'https://www.linkedin.com/in/suyoungkim82/';
export const contactEmail = 'suyoungkim82@gmail.com';
export const lastUpdatedYear = 2026;

export const pages = [
  { name: 'Home', path: '', description: 'Strategy, technology and decision science.' },
  { name: 'Professional', path: 'professional/', description: 'Experience in technology planning, mobility, consulting and engineering.' },
  { name: 'Research', path: 'research/', description: 'Operations research, semiconductor planning and technology management.' },
  { name: 'Presentations', path: 'presentations/', description: 'Selected conference and invited presentations.' },
  { name: 'Resume', path: 'resume/', description: 'Career and education at a glance.' },
  { name: 'Drawings', path: 'drawings/', description: 'Selected pen drawings, urban sketches and portraits by Suyoung Kim.' },
] as const;

export type PageName = (typeof pages)[number]['name'];

export function sitePath(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}
