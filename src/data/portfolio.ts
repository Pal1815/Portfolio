export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  summary: string;
  highlights: string[];
  tech: string[];
  linkUrl: string | null;
  linkLabel: string | null;
  category: 'AI & Full-Stack' | 'Hardware & Embedded';
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  meta: string;
  description: string;
}

export const PORTFOLIO_IDENTITY = {
  fullName: 'Pal Dhruv',
  headline: 'Building Intelligent Software. Bridging AI and Engineering.',
  tagline: 'Building software end to end, from CNNs to FPGAs.',
  location: 'Ahmedabad, Gujarat',
  email: '24bec151@nirmauni.ac.in',
  phone: '+91-8000426700',
  linkedinUrl: 'https://www.linkedin.com/in/pal-dhruv',
  linkedinDisplay: 'linkedin.com/in/pal-dhruv',
  githubUrl: 'https://github.com/Pal1815',
  githubDisplay: 'github.com/Pal1815',
  resumeUrl: '/assets/aistudio/Pal_Dhruv_Resume__4__d7ce0fcd.pdf',
  availability: 'Seeking Technical Internships',
};

export const ABOUT_PARAGRAPHS = [
  'I am a third-year Electronics and Communication Engineering student at Nirma University who builds and deploys software end to end. My projects span training a custom CNN behind a JWT-secured FastAPI backend for crop diagnostics, orchestrating a GPT-4o resume evaluation pipeline, and building real-time hardware fault tools with Arduino, Python, and Verilog.',
  'Collaborating in teams of two and six, I helped take our GoldLens concept to the Smart India Hackathon 2025 finals as one of the top five teams out of 500+. Alongside shipping systems across AI and hardware, I have solved 450+ DSA problems across LeetCode, Striver SDE Sheet, and Codeforces, and I am currently seeking a technical internship.',
];

export const HERO_METRICS = [
  { value: '450+', label: 'DSA Problems Solved', detail: '250+ in C/C++ across LeetCode & Codeforces' },
  { value: 'Top 5 / 500+', label: 'SIH 2025 Finalist', detail: 'Team of 6 · GoldLens AI research & pitch' },
  { value: '99.3%', label: 'AgriDoc CNN Accuracy', detail: '9 tomato leaf classes · 256×256 inputs' },
  { value: '8.35 / 10', label: 'B.E. ECE CGPA', detail: 'Nirma University · Aug 2024 – May 2028' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agridoc',
    title: 'AgriDoc: AI-Powered Crop Disease Detection System',
    context: 'Team of 2 · Computer Vision & FastAPI',
    summary:
      'Co-built a crop diagnostic system powered by a custom CNN classifying 9 tomato disease and health classes from 256×256 leaf images at 99.3% validation accuracy, deployed behind a React Native client.',
    highlights: [
      'Designed a 2-collection MongoDB schema (users, scans) behind 10 REST endpoints, securing 6 routes with JWT (HS256) authentication, bcrypt hashing, and FastAPI dependency injection.',
      'Built a 10-condition treatment knowledge base localized across 8 regional languages with weather-aware alerts for rural farmers.',
    ],
    tech: ['React Native', 'TensorFlow/Keras', 'FastAPI', 'MongoDB', 'JWT', 'REST APIs', 'Git', 'GitHub'],
    linkUrl: 'https://github.com/Pal1815/Team-KP',
    linkLabel: 'View Repository',
    category: 'AI & Full-Stack',
  },
  {
    id: 'resumeai',
    title: 'ResumeAI: AI Resume vs Job Description Analyzer',
    context: 'AI Workflow & Web Application',
    summary:
      'Developed a GPT-4o resume evaluation platform and Next.js/React dashboard delivering ATS-style scores in under 45 seconds per request, validated across 50+ resume–JD pairs.',
    highlights: [
      'Built a 7-node n8n pipeline handling webhook ingestion, PDF extraction, live JD retrieval, GPT-4o prompt orchestration, and structured parsing.',
      'Surfaces match scores, missing skills, section-wise feedback, prioritized fixes, and learning resources in an interactive dashboard.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'n8n', 'OpenAI GPT-4o API', 'REST APIs'],
    linkUrl: 'https://resume-analyzerai-one.vercel.app',
    linkLabel: 'Open Live App',
    category: 'AI & Full-Stack',
  },
  {
    id: 'fpga-uart',
    title: 'Automated FPGA UART Verification & Reporting Pipeline',
    context: 'Team of 2 · Simulation Mode & RTL',
    summary:
      'Built a single-command 3-stage Python, Perl, and batch pipeline covering report parsing, UART test simulation, and aggregation into a master TXT regression report and 11-column CSV.',
    highlights: [
      'Developed a standard-library Python web server with 5 REST endpoints and a browser dashboard displaying pass rate, timing slack, and fault counts.',
      'Specified a 9600-baud 8-N-1 UART in Verilog for the Altera DE2-115 (Cyclone IV) with overrun and framing status LEDs, validated end to end in simulation mode.',
    ],
    tech: ['Python', 'Perl', 'Verilog HDL', 'Batch scripting', 'REST API'],
    linkUrl: null,
    linkLabel: null,
    category: 'Hardware & Embedded',
  },
  {
    id: 'diaglog',
    title: 'DiagLog: Serial Log-Based Fault Diagnostic Tool',
    context: 'Embedded Systems & Rule Engine',
    summary:
      'Built a real-time troubleshooting tool on Arduino Uno and Python that detects and classifies 5 fault types under simulated fault injection, outputting likely causes and suggested fixes.',
    highlights: [
      'Classifies checksum errors, voltage faults, range errors, sensor dropout, and timeout/silence in real time.',
      'Implemented a rule engine with rolling-window noise filtering, structured JSONL logging, and a periodic summary dashboard.',
    ],
    tech: ['Arduino Uno', 'Python', 'Serial Communication', 'Rule-Based Diagnostics', 'JSONL'],
    linkUrl: null,
    linkLabel: null,
    category: 'Hardware & Embedded',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    items: ['Python', 'C++', 'C', 'Embedded C', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Verilog HDL', 'HTML', 'CSS'],
  },
  {
    id: 'software',
    label: 'Software Development',
    items: ['FastAPI', 'React', 'React Native', 'Next.js', 'Tailwind CSS', 'REST APIs', 'MongoDB', 'MySQL', 'JWT', 'n8n', 'Git', 'GitHub', 'Vercel', 'VS Code', 'Data Structures & Algorithms', 'OOP'],
  },
  {
    id: 'ai-ml',
    label: 'AI / Machine Learning',
    items: ['TensorFlow', 'Keras', 'CNNs', 'scikit-learn', 'OpenAI GPT-4o API', 'Prompt Engineering', 'Model Deployment', 'Jupyter Notebook'],
  },
  {
    id: 'embedded',
    label: 'Embedded Systems & Digital Design',
    items: ['Verilog HDL', 'Altera DE2-115', 'Arduino Uno', 'Serial Communication', 'MATLAB', 'Perl', 'Batch scripting'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'nirma',
    institution: 'Nirma University',
    degree: 'B.E., Electronics & Communication Engineering',
    period: 'Aug 2024 – May 2028',
    score: 'CGPA: 8.35 / 10',
  },
  {
    id: 'hsc',
    institution: 'Bilimora International School',
    degree: 'HSC (Science)',
    period: '2024',
    score: '92 PR',
  },
  {
    id: 'ssc',
    institution: 'Shree Shreeji English Medium School',
    degree: 'SSC',
    period: '2022',
    score: '94%',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025 Grand Finale Finalist',
    meta: 'Top 5 of 500+ Teams · Team of 6',
    description:
      'Owned the research and AI side and delivered the full pitch for GoldLens, a non-destructive AI-powered gold purity testing concept (FTIR, optical spectroscopy, impedance analysis) proposed as an alternative to fire assay.',
  },
  {
    id: 'dsa-450',
    title: '450+ DSA Problems Solved',
    meta: '250+ in C/C++ · LeetCode, Striver SDE Sheet & Codeforces',
    description:
      'Built strong problem-solving and debugging fundamentals across 450+ algorithmic problems while participating actively in weekly contests on LeetCode and Codeforces.',
  },
  {
    id: 'chess-winner',
    title: 'District-level Chess Competition Winner',
    meta: 'Competitive Chess',
    description:
      'Winner of a district-level chess competition.',
  },
];
