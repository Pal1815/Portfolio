export type ProjectCategory =
  | 'AI / Workflows'
  | 'Full-Stack / Mobile'
  | 'Digital Design / FPGA'
  | 'Embedded Systems';

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI / Workflows',
  'Full-Stack / Mobile',
  'Digital Design / FPGA',
  'Embedded Systems',
];

export interface ProjectMediaItem {
  id: string;
  type: 'image' | 'video';
  /** Place image/video assets inside /public/assets/ and reference as "/assets/filename.ext" */
  src: string;
  title: string;
  caption: string;
  aspect?: 'landscape' | 'portrait-mobile';
  optional?: boolean;
}

export interface ProjectCaseStudy {
  id: 'resumeai' | 'agridoc' | 'fpga-uart' | 'diaglog';
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  context: string;
  hook: string;
  overview: string;
  architectureNotes: string[];
  verifiedOutcomes: string[];
  scopeNote?: string;
  tech: string[];
  links: {
    liveUrl: string | null;
    liveLabel?: string;
    githubUrl: string | null;
    githubLabel?: string;
  };
  media: ProjectMediaItem[];
}

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'resumeai',
    title: 'ResumeAI — ATS Resume Analyzer & Job Match Scorer',
    shortTitle: 'ResumeAI',
    category: 'AI / Workflows',
    context: 'AI Workflow & Full-Stack Web App',
    hook: '7-node n8n & GPT-4o workflow delivering structured ATS match scores, skill gaps, and section feedback in under 45 seconds.',
    overview:
      'AI-powered resume evaluation and job-match scoring workflow orchestrating file/PDF extraction, live job description retrieval, an AI agent with OpenAI GPT-4o chat model, and structured JSON output via n8n behind a Next.js/React evaluation dashboard.',
    architectureNotes: [
      '7-node n8n automation pipeline handling webhook ingestion, PDF text extraction, live JD retrieval, GPT-4o prompt orchestration, and structured output parsing.',
      'Next.js and React TypeScript frontend surfacing ATS-style match scores, missing skills, section-wise feedback, prioritized fixes, and learning resources.',
      'REST API bridge connecting the interactive web client cleanly with asynchronous n8n execution webhooks.',
    ],
    verifiedOutcomes: [
      'Validated across 50+ resume–job description pairs.',
      'Returns structured ATS-style evaluation reports in under 45 seconds per request.',
      'Deployed live web client accessible on Vercel.',
    ],
    scopeNote:
      'Status Note: The Next.js frontend remains live, while the hosted n8n workflow trial powering live PDF analysis has expired. The attached execution trace and report screenshot document a verified run.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'n8n',
      'OpenAI GPT-4o API',
      'REST APIs',
    ],
    links: {
      liveUrl: 'https://resume-analyzerai-one.vercel.app',
      liveLabel: 'Live UI (Workflow Offline)',
      // Replace null with your GitHub repository URL when ready (e.g. 'https://github.com/Pal1815/...')
      githubUrl: null,
      githubLabel: 'View GitHub Repo',
    },
    media: [
      {
        id: 'resumeai-report',
        type: 'image',
        src: '/assets/aistudio/Gemini_Generated_Image_7qf2in7qf2in7qf2_f17ca849.png',
        title: 'Match Score & Skill-Gap Report',
        caption: 'Primary ATS match score breakdown, missing skills with learning resources, and prioritized resume fixes.',
        aspect: 'landscape',
      },
      {
        id: 'resumeai-n8n',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-10_173212_d8f977d5.png',
        title: 'n8n 7-Node Execution Workflow',
        caption: 'Live n8n Executions view: Webhook, Extract from File (PDF), HTTP Request, JavaScript transforms, AI Agent with OpenAI Chat Model, and Respond to Webhook.',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'agridoc',
    title: 'AgriDoc — AI-Powered Crop Disease Detection System',
    shortTitle: 'AgriDoc',
    category: 'Full-Stack / Mobile',
    context: 'Team of 2 · Computer Vision & Mobile Backend',
    hook: 'Custom CNN (99.3% validation accuracy across 9 tomato leaf classes) deployed via JWT-secured FastAPI and React Native.',
    overview:
      'Mobile crop diagnostic application covering leaf image capture and upload, CNN-based disease classification (such as Late blight in demo walkthroughs), weather-aware risk context, treatment guidance, localization across 8 regional languages, and PDF diagnostic report export.',
    architectureNotes: [
      'Trained a custom TensorFlow/Keras CNN classifying 9 tomato leaf disease and health classes from 256×256 input images.',
      'Built a 2-collection MongoDB schema (users, scans) behind 10 FastAPI REST endpoints, securing 6 routes with HS256 JWT tokens and bcrypt password hashing.',
      'Integrated a 10-condition treatment knowledge base across 8 regional languages with weather-aware alerts and PDF report export.',
    ],
    verifiedOutcomes: [
      'Achieved 99.3% validation accuracy across 9 tomato disease and health classes (256×256 inputs).',
      'End-to-end mobile client-to-FastAPI inference workflow demonstrated across scan capture, diagnosis, and treatment output.',
    ],
    tech: [
      'React Native',
      'TensorFlow / Keras',
      'CNNs',
      'FastAPI',
      'MongoDB',
      'JWT (HS256)',
      'REST APIs',
      'Git / GitHub',
    ],
    links: {
      liveUrl: null,
      githubUrl: 'https://github.com/Pal1815/Team-KP',
      githubLabel: 'View GitHub Repo',
    },
    media: [
      {
        id: 'agridoc-demo-video',
        type: 'video',
        src: '/assets/aistudio/WhatsApp_Video_2026-12-12_at_1.04.44_AM_a0b64366.mp4',
        title: 'Mobile App Diagnostic Walkthrough',
        caption:
          'Full vertical mobile recording showing weather risk context, scan history, multi-language settings, leaf upload, Late blight diagnosis, treatment plans, and PDF report export.',
        aspect: 'portrait-mobile',
      },
      {
        id: 'agridoc-screens',
        type: 'image',
        src: '/assets/agridoc-screenshot.png',
        title: 'Diagnostic & Treatment Screen',
        caption: 'Optional mobile diagnostic detail view.',
        aspect: 'portrait-mobile',
        optional: true,
      },
    ],
  },
  {
    id: 'fpga-uart',
    title: 'Automated FPGA UART Verification & Reporting Pipeline',
    shortTitle: 'FPGA UART Pipeline',
    category: 'Digital Design / FPGA',
    context: 'Team of 2 · RTL & Verification Automation',
    hook: 'Single-command 3-stage Python/Perl/Batch verification flow for 9600-baud 8-N-1 Verilog UART with REST regression dashboard.',
    overview:
      'Automated verification and reporting workflow for 9600-baud 8-N-1 UART logic targeted at the Altera DE2-115 (Cyclone IV), pairing automated simulation test aggregation with a standard-library Python REST server and browser regression dashboard.',
    architectureNotes: [
      '3-stage Python, Perl, and Batch pipeline executing report parsing, UART test simulation, and aggregation from a single command.',
      'Outputs a master TXT regression report alongside an 11-column CSV summarizing pass rate, timing slack, and fault counts.',
      'Standard-library Python web server exposing 5 REST endpoints to power a local regression monitoring dashboard.',
      'Specified 9600-baud 8-N-1 UART in Verilog HDL with overrun and framing status LED indicators.',
    ],
    verifiedOutcomes: [
      'Single-command regression flow validated end to end in simulation mode.',
      'Generates structured TXT + 11-column CSV artifacts and renders pass-rate, timing slack, and fault metrics on the local web dashboard.',
    ],
    scopeNote:
      'Development Note: The current walkthrough demonstrates the 3-stage reporting pipeline and local web dashboard in simulation/demo mode. Full end-to-end hardware automation on the physical Altera DE2-115 board is actively in progress while resolving stage-specific board integration issues.',
    tech: ['Verilog HDL', 'Altera DE2-115 (RTL)', 'Python', 'Perl', 'Batch Scripting', 'REST API'],
    links: {
      liveUrl: null,
      // Replace null with your GitHub repository URL when ready (e.g. 'https://github.com/Pal1815/...')
      githubUrl: null,
      githubLabel: 'View GitHub Repo',
    },
    media: [
      {
        id: 'fpga-uart-demo-video',
        type: 'video',
        src: '/assets/aistudio/Recording_2026-12-10_174750_dcc775f4.mp4',
        title: 'CLI Pipeline & Local Web Dashboard Walkthrough',
        caption:
          'Simulation-mode CLI runner generating master TXT/CSV regression reports, plus local web control panel (127.0.0.1:8888) with virtual DE2-115 status LEDs, pipeline controls, and CSV export.',
        aspect: 'landscape',
      },
      {
        id: 'fpga-uart-dashboard-img',
        type: 'image',
        src: '/assets/fpga-uart-dashboard.png',
        title: 'Regression Dashboard Snapshot',
        caption: 'Optional screenshot of pass rate, timing slack, and fault metrics.',
        aspect: 'landscape',
        optional: true,
      },
    ],
  },
  {
    id: 'diaglog',
    title: 'DiagLog — Serial Log-Based Fault Diagnostic Tool',
    shortTitle: 'DiagLog',
    category: 'Embedded Systems',
    context: 'Arduino Uno & Python Serial Diagnostics',
    hook: 'Real-time serial monitor and rule engine classifying 5 embedded fault modes (checksum, voltage, range, dropout, timeout) with suggested fixes.',
    overview:
      'Python serial diagnostic and fault-classification tool paired with Arduino Uno firmware that monitors incoming sensor streams, flags fault codes (including ERR_RANGE and ERR_CHECKSUM) with likely causes and actionable fixes, and logs periodic JSONL session summaries.',
    architectureNotes: [
      'Arduino Uno sensor stream and simulated fault-injection firmware transmitting structured frames over UART serial.',
      'Python rule engine applying rolling-window noise filtering before classifying 5 distinct fault modes.',
      'Outputs likely root causes, suggested corrective actions, structured JSONL logs, and a periodic CLI summary dashboard.',
    ],
    verifiedOutcomes: [
      'Detects and classifies 5 fault types under simulated fault injection: checksum errors, voltage faults, range errors, sensor dropout, and timeout/silence.',
      'Produces real-time diagnostic terminal alerts and structured JSONL session logs.',
    ],
    tech: ['Arduino Uno', 'Python', 'Serial Communication', 'Rule-Based Diagnostics', 'JSONL'],
    links: {
      liveUrl: null,
      // Replace null with your GitHub repository URL when ready (e.g. 'https://github.com/Pal1815/...')
      githubUrl: null,
      githubLabel: 'View GitHub Repo',
    },
    media: [
      {
        id: 'diaglog-cli-img',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-10_175511_439a575e.png',
        title: 'CLI Fault Detection & Session Summary',
        caption:
          'Real-time serial diagnostic terminal flagging ERR_RANGE and ERR_CHECKSUM faults with likely causes, suggested fixes, and an 88s session summary across 5 fault codes.',
        aspect: 'landscape',
      },
      {
        id: 'diaglog-hardware-img',
        type: 'image',
        src: '/assets/diaglog-hardware.png',
        title: 'Arduino Uno Setup Photo',
        caption: 'Optional hardware bench setup.',
        aspect: 'landscape',
        optional: true,
      },
    ],
  },
];
