export const PERSONAL_INFO = {
  name: 'Lokesh N Kuler',
  title: 'Aspiring Software Engineer | Computer Science Engineering Student',
  location: 'Doddaballapur, Bengaluru Rural, Karnataka',
  email: 'lokeshkuler@gmail.com',
  phone: '9886193296',
  linkedin: 'https://linkedin.com/in/lokesh-n-kuler-231b9b3ba',
  github: 'https://github.com/Lokesh-N-Kuler',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#experience' },
  { label: 'Education', href: '#education', desktopOnly: true },
];

export const SNAPSHOT_ITEMS = [
  {
    label: 'Academic Standing',
    value: 'B.E. CSE (2024–2028)',
    detail: 'CGPA: 7.55/10 (up to 4th semester)',
    tabularNums: true,
  },
  {
    label: 'Featured Project',
    value: 'CivicTrack',
    detail: 'React.js, FastAPI, PostgreSQL & Maps',
  },
  {
    label: 'Core Languages',
    value: 'C · C++ · Python · Java',
    detail: 'JavaScript & TypeScript',
  },
  {
    label: 'Location',
    value: 'Bengaluru Rural',
    detail: 'Doddaballapur, Karnataka',
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: 'code',
    colSpan: 'lg:col-span-2',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript'],
  },
  {
    title: 'Computer Science Fundamentals',
    icon: 'memory',
    colSpan: 'lg:col-span-2',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Algorithm Design',
    ],
  },
  {
    title: 'Web Technologies',
    icon: 'language',
    colSpan: 'lg:col-span-2',
    items: ['HTML', 'CSS', 'React.js', 'TypeScript'],
  },
  {
    title: 'Databases',
    icon: 'database',
    colSpan: 'lg:col-span-3',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    title: 'Tools and Platforms',
    icon: 'build',
    colSpan: 'lg:col-span-3',
    items: ['Git', 'GitHub', 'VS Code', 'Linux', 'Windows'],
  },
  {
    title: 'Soft Skills',
    icon: 'psychology',
    colSpan: 'lg:col-span-6',
    items: [
      'Communication Skill',
      'Problem-Solving',
      'Critical Thinking',
      'Team Collaboration',
      'Time Management',
      'Adaptability',
      'Quick Learning',
      'Analytical Thinking',
      'Presentation Skills',
      'Attention to Detail',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'civictrack',
    title: 'CivicTrack – Civic Grievance Management System',
    badge: '01 · FULL-STACK',
    isBadgePill: true,
    colSpan: 'md:col-span-2 lg:col-span-6',
    image: '/images/project_civictrack.jpg',
    imageAlt: 'CivicTrack civic grievance management system preview',
    highlights: [
      'Developed a full-stack platform for citizens to submit civic complaints and track grievance status.',
      'Built REST APIs with FastAPI and integrated PostgreSQL and SQLAlchemy for data persistence and management.',
      'Integrated Leaflet and OpenStreetMap to support location-based grievance reporting and interactive map visualization.',
      'Implemented role-based access and department-based grievance workflows to support complaint assignment and resolution.',
    ],
    tags: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Leaflet',
      'OpenStreetMap',
    ],
    githubUrl: 'https://github.com/Lokesh-N-Kuler/CivicTrack',
    liveUrl: 'https://civic-track-smoky-pi.vercel.app',
  },

  {
    id: 'civictrack',
    title: 'CivicTrack – Civic Grievance Management System',
    badge: '01 · FULL-STACK',
    isBadgePill: true,
    colSpan: 'md:col-span-2 lg:col-span-6',
    image: '/images/project_civictrack.jpg',
    imageAlt: 'CivicTrack civic grievance management system preview',
    highlights: [
      'Developed a full-stack platform for citizens to submit civic complaints and track grievance status.',
      'Built REST APIs with FastAPI and integrated PostgreSQL and SQLAlchemy for data persistence and management.',
      'Integrated Leaflet and OpenStreetMap to support location-based grievance reporting and interactive map visualization.',
      'Implemented role-based access and department-based grievance workflows to support complaint assignment and resolution.',
    ],
    tags: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Leaflet',
      'OpenStreetMap',
    ],
    githubUrl: 'https://github.com/Lokesh-N-Kuler/CivicTrack',
    liveUrl: 'https://civic-track-smoky-pi.vercel.app',
  },

];

export const ACHIEVEMENTS = [
  {
    period: 'APRIL 2026',
    title: 'Campus Ambassador',
    organization: 'Alpha Innovation',
    description:
      'Served as Campus Ambassador representing Alpha Innovation within the student engineering community.',
    active: true,
  },
  {
    period: '2026',
    title: 'VoltX-IGNIVOX 2026 IDEATHON',
    organization: 'Innovation Event',
    description:
      'Participated in an innovation event; project involvement: MANAS AI mental health detection application.',
    active: false,
  },

];

export const CERTIFICATIONS = [
  {
    title: 'Machine Learning with Python – Internship Completion',
    issuer: 'Alpha Innovation · June 2026',
  },
  {
    title: 'Linux for DevOps – Masterclass',
    issuer: 'TrainWithShubham · September 2026',
  },
  {
    title: 'Industrial Training',
    issuer: 'Alpha Innovation · June 2026',
  },
  {
    title: 'UI/UX Design',
    issuer: 'Talentize.official · January 2026',
  },
];

export const EDUCATION_ITEMS = [
  {
    period: 'JUNE 2024 — PRESENT',
    badge: 'Expected Graduation: 2028',
    degree: 'Bachelor of Engineering (B.E.), Computer Science and Engineering',
    institution: 'Rajiv Gandhi Institute of Technology, Bengaluru',
    result: 'CGPA: 7.55/10 (up to 4th semester)',
    coursework: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Algorithm Design',
    ],
    active: true,
  },
  {
    period: 'PRE-UNIVERSITY',
    badge: 'Percentage: 79.33%',
    degree: 'Pre-University Course (PUC), Science – PCMB',
    institution: 'Vidyanidhi Independent PU College, Gangadharpura, Doddaballapur',
    active: false,
  },
  {
    period: 'SECONDARY SCHOOL',
    badge: 'Percentage: 84.48%',
    degree: 'SSLC / Class X',
    institution: 'PSMB Government High School, Hediyal, Ranebennur, Haveri',
    active: false,
  },
];

export const CONTACT_CARDS = [
  {
    label: 'Email',
    value: 'lokeshkuler@gmail.com',
    href: 'mailto:lokeshkuler@gmail.com',
    external: false,
  },
  {
    label: 'Phone',
    value: '9886193296',
    href: 'tel:9886193296',
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/lokesh-n-kuler-231b9b3ba',
    href: 'https://linkedin.com/in/lokesh-n-kuler-231b9b3ba',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/Lokesh-N-Kuler',
    href: 'https://github.com/Lokesh-N-Kuler',
    external: true,
  },
];
