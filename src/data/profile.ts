export const institutionLinks = {
  samsungElectronics: 'https://www.samsung.com/global/ir/',
  hyundai: 'https://www.hyundai.com/worldwide/en',
  kearney: 'https://www.kearney.com/',
  samsungEA: 'https://www.samsungena.com/en',
  koreaUniversity: 'https://www.korea.edu/en',
  illinois: 'https://illinois.edu/about/',
  hanyang: 'https://www.hanyang.ac.kr/web/eng',
  nus: 'https://www.nus.edu.sg/',
};

type ProfileImage = { path: string; alt: string; width: number; height: number };

type CareerEntry = {
  organization: string;
  url: string;
  remit?: string;
  organizationNote?: string;
  formerName?: string;
  role: string;
  period: string;
  description: string;
  areas: readonly string[];
  project?: { title: string; location: string; photo?: ProfileImage };
};

export const career: readonly CareerEntry[] = [
  {
    organization: 'Samsung Electronics',
    url: institutionLinks.samsungElectronics,
    role: 'Head of the Application and Technology Planning Part',
    period: '2022–Present',
    areas: ['Technology planning', 'Business development', 'Market intelligence'],
    description: 'Heads the Application and Technology Planning Part within the Foundry Business of the Device Solutions (DS) Division. The role covers strategic planning, governance and business development. Previously covered automotive semiconductor markets and has provided written input on selected investment proposals.',
  },
  {
    organization: 'Hyundai Motor Company',
    url: institutionLinks.hyundai,
    role: 'Senior Strategy Manager, Open Innovation Strategy Team',
    remit: 'Strategy & Technology Division · Hyundai Motor Group remit',
    organizationNote: 'The Open Innovation Strategy Team has since moved to the Corporate Planning Division.',
    period: '2020–2022',
    areas: ['Open innovation', 'Business development', 'Future mobility'],
    description: 'Developed future mobility strategies for Hyundai Motor Group while employed by Hyundai Motor Company. The work included a vehicle foundry concept and applications for purpose-built vehicles. Worked with the investment team on startup meetings and initial reviews of potential opportunities.',
  },
  {
    organization: 'Kearney',
    url: institutionLinks.kearney,
    formerName: 'A.T. Kearney',
    role: 'Strategy and Operations Consultant',
    period: '2016–2020',
    areas: ['Corporate strategy', 'Digital transformation', 'Process improvement'],
    description: 'Advised companies in semiconductors, telecommunications and engineering on strategy and operations. Evaluated applications of digital technology in semiconductor manufacturing and engineering supply chains to improve operating processes.',
  },
  {
    organization: 'Samsung E&A',
    url: institutionLinks.samsungEA,
    formerName: 'Samsung Engineering',
    role: 'Project Control Manager',
    period: '2012–2016',
    areas: ['Project controls', 'Cost forecasting', 'Budget management'],
    project: { title: 'Norte II Combined Cycle Power Plant', location: 'Chihuahua, Mexico' },
    description: 'Managed budgets, cost forecasts and change documentation for a combined-cycle power plant project. He applied statistical analysis to cost forecasting and assessed how schedule changes affected project delivery.',
  },
];

type EducationEntry = {
  institution: string;
  url: string;
  program: string;
  period: string;
  focus: string;
};

export const education: readonly EducationEntry[] = [
  { institution: 'Korea University', url: institutionLinks.koreaUniversity, program: 'Ph.D. candidate in Management of Technology', period: '2024–Present', focus: 'Operations research, semiconductor foundry capacity allocation and new business development.' },
  { institution: 'University of Illinois Urbana-Champaign', url: institutionLinks.illinois, program: 'M.S. in Civil Engineering, Construction Management', period: '2011', focus: 'Construction management, decision and risk analysis, and data modeling. Independent study in virtual design and construction and semantic modeling.' },
  { institution: 'Hanyang University', url: institutionLinks.hanyang, program: 'B.S. in Architecture', period: '2010', focus: 'Graduated cum laude and participated in the Space Research Group.' },
  { institution: 'National University of Singapore', url: institutionLinks.nus, program: 'Exchange Student, Department of Architecture', period: 'Aug–Nov 2004', focus: 'Completed an academic exchange during undergraduate studies at Hanyang University.' },
];

export const research = {
  interests: ['Operations research', 'Semiconductor capacity planning', 'New business development'],
  affiliation: 'Smart Operations Laboratory, Korea University',
  labUrl: 'https://solab.korea.ac.kr/',
  programUrl: 'https://mot.korea.ac.kr/sub3_1_a.php',
};

export const ventureTraining = {
  name: 'Venture Investment Professional Training (V-Up)',
  provider: 'Korea Venture Capital Institute (KVCI)',
  url: 'https://edu.kvca.or.kr/enrolment/courseInformation',
};

export const credentials = [
  { name: 'Project Management Professional (PMP)', url: 'https://www.pmi.org/certifications/project-management-pmp' },
  { name: 'LEED AP Building Design and Construction', url: 'https://www.usgbc.org/credentials/leed-ap' },
  { name: 'Korea Associate Coach (KAC)', url: 'https://www.kcoach.or.kr/index.do' },
  { name: 'Professional Boxer, Class C (South Korea)', url: 'http://www.kbaboxing.co.kr/status_ranking/12911' },
] as const;

export const portrait: ProfileImage = {
  path: 'images/skim.jpg',
  alt: 'Portrait of Suyoung Kim',
  width: 298,
  height: 404,
};

export const resumePdf = 'suyoung-kim-resume.pdf';
