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
    detail: 'CGPA: 7.05/10 (up to 4th semester)',
    tabularNums: true,
  },
  {
    label: 'Shipped Systems',
    value: '4 Repositories',
    detail: 'Full-Stack, Smart City, AI & Tooling',
    tabularNums: true,
  },
  {
    label: 'Core Languages',
    value: 'C · C++ · Python · Java',
    detail: 'JavaScript ',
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
    items: ['HTML', 'CSS', 'React.js', 'JavaScript'],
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
    colSpan: 'lg:col-span-3',
    image: '/images/project_civictrack.jpg',
    imageAlt: 'CivicTrack civic grievance management system preview',
    summary:
      'Full-stack civic grievance reporting and resolution platform with geotagged Leaflet/OpenStreetMap issue submission, FastAPI REST endpoints, PostgreSQL persistence, and role-based department workflows.',
    tags: ['React.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Leaflet'],
    githubUrl: 'https://github.com/Lokesh-N-Kuler/CivicTrack',
    liveUrl: 'https://civic-track-smoky-pi.vercel.app',
    details: {
      overview:
        'CivicTrack is a full-stack civic grievance reporting and resolution platform connecting citizens with municipal departments for transparent complaint submission, triage, and status tracking.',
      problemStatement:
        'Municipal grievance reporting often lacks geospatial context, automated department routing, and end-to-end visibility into complaint resolution status.',
      proposedSolution:
        'Built a unified React + TypeScript frontend and FastAPI backend backed by PostgreSQL and SQLAlchemy, integrating Leaflet and OpenStreetMap for location-tagged reporting and role-based workflows.',
      keyFeatures: [
        'Geotagged civic complaint submission with interactive Leaflet and OpenStreetMap visualization',
        'RESTful FastAPI endpoints backed by PostgreSQL and SQLAlchemy ORM persistence',
        'Role-based access control separating citizen, department, and administrative views',
        'Department-based grievance assignment, filtering, and real-time resolution status tracking',
      ],
      technologiesUsed: [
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
      architecture:
        'Decoupled React + TypeScript + Tailwind CSS SPA communicating with a Python FastAPI service layer that enforces role-based workflows and persists complaints in PostgreSQL via SQLAlchemy.',
      howItWorks: [
        'Citizens submit complaints pinned to exact coordinates using the interactive Leaflet/OpenStreetMap view.',
        'FastAPI validates payloads and persists grievance records and status history into PostgreSQL via SQLAlchemy.',
        'Department administrators review, assign, and update complaint statuses through role-restricted routes.',
      ],
      contributions: [
        'Developed the full-stack React.js + TypeScript citizen and admin interfaces.',
        'Built FastAPI REST APIs and designed PostgreSQL schemas using SQLAlchemy.',
        'Integrated Leaflet and OpenStreetMap for spatial complaint visualization and filtering.',
        'Implemented role-based access and department-level grievance resolution workflows.',
      ],
      challenges:
        'Coordinating interactive map markers and filters with relational grievance statuses while keeping role-based department transitions consistent across client and backend.',
      futureImprovements: [
        'Add automated SLA escalation notifications for overdue municipal tickets.',
        'Support citizen photo evidence compression and status change audit timelines.',
      ],
    },
  },
  {
    id: 'citypilot-ai',
    title: 'CityPilot AI',
    badge: '02 · SMART CITY & AI',
    colSpan: 'lg:col-span-3',
    image: '/images/project_citypilot.jpg',
    imageAlt: 'CityPilot AI Bengaluru smart city digital twin interface preview',
    summary:
      'AI-powered smart city digital twin for Bengaluru unifying live traffic, flood risk, air quality, weather, and emergency telemetry in an interactive React dashboard backed by FastAPI and Gemini 2.5 Flash.',
    tags: ['React', 'Vite', 'FastAPI', 'Recharts', 'Leaflet', 'Gemini API'],
    githubUrl: 'https://github.com/Lokesh-N-Kuler/CityPilot-AI',
    details: {
      overview:
        'CityPilot AI (CityTwin AI) is a full-stack Smart City Digital Twin for Bengaluru combining a multi-module React + Vite telemetry dashboard with a FastAPI backend and grounded Gemini 2.5 Flash assistant.',
      problemStatement:
        'Urban telemetry—traffic congestion, flood risk indicators, air quality, weather, and emergency incidents—is spread across disconnected external APIs, making cross-domain monitoring slow and fragmented.',
      proposedSolution:
        'Consolidated TomTom Traffic Flow/Incidents and Open-Meteo Weather, Air Quality, and Flood (GloFAS v4) APIs into asynchronous FastAPI routes with computed risk/AQI scores and a live-data-grounded Gemini assistant.',
      keyFeatures: [
        'City Overview dashboard with interactive Leaflet Bengaluru map, weather card, live charts, and recent alerts',
        'Traffic Management with TomTom flow layers, area congestion bar chart, signal status, road closures, and route recommendations',
        'Flood Monitoring & Prediction across 8 Bengaluru zones combining rainfall (60%) and GloFAS v4 river discharge vs. 30-day baseline (40%)',
        'Pollution & City Analytics computing CPCB Indian National AQI sub-indices, dominant pollutant, and JSON snapshot history',
        'AI City Assistant powered by google-genai (gemini-2.5-flash) with keyword-routed live context injection',
      ],
      technologiesUsed: [
        'React',
        'Vite',
        'Recharts',
        'Leaflet',
        'React-Leaflet',
        'Axios',
        'React Icons',
        'Python',
        'FastAPI',
        'HTTPX',
        'Google GenAI (Gemini 2.5 Flash)',
        'TomTom Traffic API',
        'Open-Meteo Weather / AQI / Flood APIs',
      ],
      architecture:
        'React + Vite frontend (citytwin-ai) renders 7 monitoring views using Recharts and Leaflet, calling FastAPI (backend/main.py) routers (/api/dashboard, /api/traffic, /api/weather, /api/pollution, /api/flood, /api/emergency, /api/analytics, /api/ai) that aggregate TomTom and Open-Meteo feeds.',
      howItWorks: [
        'Dashboard modules fetch live telemetry via frontend service modules with request deduplication and caching.',
        'FastAPI routes query TomTom and Open-Meteo concurrently via httpx.AsyncClient and compute flood risk and CPCB AQI metrics.',
        'Analytics snapshots append to backend/data/analytics_history.json for trend visualization in CityPerformanceChart.',
        'AI Assistant routes user queries to matching live domain endpoints and instructs Gemini 2.5 Flash to answer strictly from verified payloads.',
      ],
      contributions: [
        'Engineered the modular FastAPI backend across 8 domain routers and external API integrations.',
        'Implemented CPCB National AQI breakpoint calculations and multi-zone weighted flood scoring.',
        'Built responsive dashboard pages with Recharts visualizations and interactive Leaflet/TomTom maps.',
        'Integrated Gemini 2.5 Flash with domain keyword routing and strict anti-hallucination guardrails.',
      ],
      challenges:
        'Eliminating sequential Open-Meteo request bottlenecks (18 sequential calls in flood monitoring) via concurrent asyncio.gather fetching, preventing self-HTTP timeouts in analytics/AI routes, and handling TomTom reverse-geocoding rate limits.',
      futureImprovements: [
        'Persist analytics_history.json snapshots into a time-series PostgreSQL/TimescaleDB store.',
        'Stream live incident and flood threshold alerts over WebSockets.',
      ],
    },
  },
  {
    id: 'reviewmind',
    title: 'ReviewMind',
    badge: '03 · AI CODE REVIEW',
    colSpan: 'lg:col-span-3',
    image: '/images/project_reviewmind.png',
    imageAlt: 'ReviewMind AI code review agent and persistent memory workflow preview',
    summary:
      'AI-powered code review agent with persistent project memory, pairing deterministic Python AST security checks, Hindsight semantic memory banks, and Groq LLM structured reviews inside a Monaco Editor UI.',
    tags: ['React 19', 'Monaco Editor', 'FastAPI', 'SQLAlchemy', 'Groq API', 'Hindsight'],
    githubUrl: 'https://github.com/Lokesh-N-Kuler/ReviewMind',
    details: {
      overview:
        'ReviewMind is a full-stack AI code review platform built with FastAPI, React 19, Monaco Editor, Groq AI, and Hindsight by Vectorize—enabling an agent that remembers prior reviews, project coding standards, and recurring developer mistakes.',
      problemStatement:
        'Stateless AI code review tools treat every file or snippet in isolation, forgetting past findings and team conventions and repeating inconsistent feedback across iterations.',
      proposedSolution:
        'Combined local deterministic Python AST static analysis with per-project Hindsight Cloud memory banks (reviewmind-project-{id}) and Groq structured JSON output so each review recalls relevant history before analysis and retains validated lessons afterward.',
      keyFeatures: [
        'Interactive two-panel Monaco Editor workspace supporting Python, JS, TS, Java, C++, and SQL with line jumping',
        'Local AST static security analyzer detecting SQL injection, eval()/exec(), subprocess(shell=True), os.system(), pickle.loads(), and XSS',
        'Persistent project-isolated memory banks via hindsight-client (recall() before review, retain() after review and feedback)',
        'JWT & Bcrypt authentication, multi-project management, Alembic migrations, and GitHub PAT/PR review integration',
        'Automated Pytest suite covering AST analysis, auth/projects, Groq connectivity, and Hindsight bank isolation',
      ],
      technologiesUsed: [
        'React 19',
        'Vite',
        'Tailwind CSS v4',
        'Monaco Editor',
        'React Router DOM',
        'Axios',
        'DOMPurify',
        'Python 3.13',
        'FastAPI',
        'Pydantic v2',
        'SQLAlchemy 2.0',
        'Alembic',
        'PostgreSQL / SQLite',
        'PyJWT & Bcrypt',
        'Python AST',
        'Groq SDK',
        'Hindsight Client',
        'Pytest',
      ],
      architecture:
        'React + Monaco SPA authenticates via JWT Axios interceptors against FastAPI routers (/api/auth, /api/projects, /api/reviews, /api/memory, /api/github). ReviewService orchestrates ast_parser.py, MemoryService (Hindsight Cloud), AIService (Groq), and SQLAlchemy persistence.',
      howItWorks: [
        'Developer submits code in Monaco Editor or selects a GitHub PR through /api/github.',
        'ast_parser.py runs deterministic static security checks on the submitted source.',
        'MemoryService.recall_memories() queries Hindsight bank reviewmind-project-{id} using extracted code keywords.',
        'AIService sends code, AST findings, coding standards, and recalled memories to Groq for structured JSON findings.',
        'Findings are deduplicated, scored, stored in SQLAlchemy, and critical lessons are retained in Hindsight.',
      ],
      contributions: [
        'Built the 10-step ReviewService orchestrator merging deterministic AST findings with Groq LLM reviews.',
        'Implemented ast_parser.py static vulnerability detectors and SQLAlchemy + Alembic schemas.',
        'Engineered MemoryService with Hindsight bank isolation, key sanitization, and typed error handling.',
        'Created the Monaco Editor two-panel review UI, GitHub integration views, and Pytest verification suite.',
      ],
      challenges:
        'Enforcing strict cross-project memory isolation via dedicated bank IDs, hardening system prompts against prompt injection inside submitted source code, dynamically resolving available Groq models, and degrading gracefully if Hindsight Cloud is unreachable.',
      futureImprovements: [
        'Add webhook-driven automatic pull request reviews on GitHub push/PR events.',
        'Expand language-specific AST parsers beyond Python to full TypeScript and Java syntax trees.',
      ],
    },
  },
  {
    id: 'ai-powered-terminal',
    title: 'AI-Powered Terminal',
    badge: '04 · DEVELOPER TOOLING',
    colSpan: 'lg:col-span-3',
    image: '/images/project_ai_terminal.jpg',
    imageAlt: 'AI-Powered Terminal xterm.js multi-shell interface preview',
    summary:
      'Browser-based multi-shell terminal emulator built with React, xterm.js, and FastAPI, supporting stateful PowerShell, CMD, and Bash command execution with persistent SQLite command history.',
    tags: ['React 19', 'Vite', 'xterm.js', 'FastAPI', 'Python', 'SQLite'],
    githubUrl: 'https://github.com/Lokesh-N-Kuler/AI-POWERED-TERMINAL',
    details: {
      overview:
        'AI-Powered Terminal is a full-stack web terminal emulator pairing an interactive @xterm/xterm React interface with a FastAPI execution backend and SQLite command history storage.',
      problemStatement:
        'Switching across PowerShell, CMD, and Bash consoles makes it harder to inspect unified command outputs, working directories, exit codes, and execution history from a single browser workspace.',
      proposedSolution:
        'Implemented an xterm.js terminal UI with shell switching and a FastAPI execution service (TerminalSession) that dispatches commands to OS shells, tracks stateful working directories, and logs every run to SQLite.',
      keyFeatures: [
        'In-browser terminal emulator powered by @xterm/xterm and @xterm/addon-fit with responsive resizing',
        'Multi-shell selector supporting PowerShell, CMD, and Bash execution',
        'Interactive keyboard handling for Enter execution, Backspace editing, and Ctrl+C (^C) reset',
        'Stateful working directory (cwd) tracking across cd commands inside TerminalSession',
        'SQLite command_history persistence with GET /api/history/ viewer and DELETE /api/history/ clear action',
      ],
      technologiesUsed: [
        'React 19',
        'Vite',
        '@xterm/xterm',
        '@xterm/addon-fit',
        'Python',
        'FastAPI',
        'Uvicorn',
        'Pydantic',
        'SQLite',
        'subprocess',
        'psutil',
      ],
      architecture:
        'React SPA renders Terminal.jsx (xterm.js + shell switcher) and CommandHistory.jsx, communicating over REST with FastAPI (backend/main.py). executor.py runs OS subprocesses with a 30s timeout and logs outputs via database/history.py into terminal.db.',
      howItWorks: [
        'User enters commands in the xterm.js canvas and selects PowerShell, CMD, or Bash.',
        'terminalService.js sends { command, shell, cwd } to POST /api/terminal/execute.',
        'TerminalSession runs the command via subprocess.run, updates cwd on cd, and saves stdout/stderr/exit_code to SQLite.',
        'CommandHistory.jsx queries /api/history/ to display executed commands, shells, exit codes, and timestamps.',
      ],
      contributions: [
        'Built the xterm.js terminal component with input buffering, Ctrl+C handling, and FitAddon resize support.',
        'Implemented the FastAPI backend, TerminalSession shell dispatcher, and cross-platform cd directory tracking.',
        'Designed the SQLite command_history schema, CRUD history routes, and CommandHistory UI.',
      ],
      challenges:
        'Mapping browser terminal control characters (Enter, Backspace, Ctrl+C) cleanly to xterm.js CRLF formatting, persisting working directory state across stateless HTTP calls, and handling platform differences between Windows PowerShell/CMD and Bash.',
      futureImprovements: [
        'Integrate Gemini API natural-language-to-command translation and pre-execution safety explanations.',
        'Stream long-running command stdout/stderr in real time over WebSockets.',
        'Remove the duplicate subprocess execution call in TerminalSession.execute for cleaner single-pass execution.',
      ],
    },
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
