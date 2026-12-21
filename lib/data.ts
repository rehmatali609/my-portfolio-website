import { ExperienceItem, Project, SkillCategory, Award, ResearchProject, Certification, StatLabel, Recommendation, SocialLink } from './types';

export const PERSONAL_INFO = {
  name: 'Rehmat Ali',
  role: 'Computer Engineering, GIK Institute',
  headline: 'Computer engineer working on embedded systems security, RISC-V firmware verification and applied machine learning.',
  intro:
    'I am a final year Computer Engineering undergraduate at GIK Institute and an undergraduate researcher in the ARES Research Group, where I work on binary code analysis and formal verification for embedded firmware. Alongside research I build software and ML systems, from full-stack applications to a retrieval-augmented assistant for hardware research papers.',
  availability: "Open to Master's research positions and computer hardware, embedded and software internships or jobs",
  location: 'Skardu, Gilgit-Baltistan, Pakistan',
  email: 'rehmatalisabiry202@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rehmat-ali-49a09932b/',
  linkedinExperienceUrl: 'https://www.linkedin.com/in/rehmat-ali-49a09932b/details/experience/',
  linkedinProjectsUrl: 'https://www.linkedin.com/in/rehmat-ali-49a09932b/details/projects/',
  linkedinCertificationsUrl: 'https://www.linkedin.com/in/rehmat-ali-49a09932b/details/certifications/',
  github: 'https://github.com/rehmatali609',
  resumeUrl: 'https://drive.google.com/drive/folders/1SfJjzSFz6LdsbG2jBFS8O64u4PtbpMuS?usp=sharing',
  siteUrl: 'https://rehmat-ali-portfolio-website.vercel.app',
};


export const RELEVANT_COURSES = [
  'Digital Logic Design',
  'Embedded Systems',
  'Circuit Analysis',
  'Microprocessor Interfacing',
  'Digital Signal Processing',
  'Computational Methods & Techniques',
  'Database Management Systems',
  'Data Structures & Algorithms (DSA)',
  'Object-Oriented Programming (OOP)',
  'Cloud Computing',
  'Quantum Computing',
  'Internet of Things (IoT)',
  'Professional Issues in IT'
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ares-researcher',
    role: 'Undergraduate Researcher',
    organization: 'ARES Research Group, GIK Institute × NESCOM',
    period: 'Mar 2026 – Present',
    start: '2026-03',
    supervisors: 'Dr. Muhammad Irfan and Dr. Fahad Bin Muslim',
    description: 'Research on binary code analysis for embedded systems security and reliability.',
    bullets: [
      'Evaluating binary analysis and reverse-engineering tools (OOAnalyzer, Ramblr) on compiled C++ code.',
      'Applying abstract interpretation and SMT-based translation validation to RISC-V firmware. Details in the Research section.',
    ],
    tags: ['Binary Analysis', 'Formal Verification', 'RISC-V', 'SMT Solvers'],
  },
  {
    id: 'techno-director',
    role: 'Director Programming',
    organization: 'Team Techno, GIK Institute',
    period: '2023 – Present',
    start: '2023-01',
    description: 'Leads embedded programming for the institute robotics team.',
    bullets: [
      'Wrote control firmware for RC cars, line-following and obstacle-avoidance robots in Arduino and Embedded C.',
      'Led a 3-day hands-on robotics programming workshop for 25+ students.',
    ],
    tags: ['Embedded C', 'Arduino', 'Robotics', 'PID Control'],
  },
  {
    id: 'acm-executive',
    role: 'Executive Council Member',
    organization: 'ACM Student Chapter, GIK Institute',
    period: '2023 – Present',
    start: '2023-01',
    description: 'Runs technical workshops and competitive programming events.',
    bullets: [
      "Managed technical operations for SoftCom '26, with 30+ competing teams.",
      'Designed and taught C++ algorithm workshops.',
    ],
    tags: ['C++', 'Competitive Programming', 'Event Management'],
  },
  {
    id: 'preply-tutor',
    role: 'Mathematics Tutor',
    organization: 'Preply',
    period: 'May 2026 – Present',
    start: '2026-05',
    location: 'Remote, part-time',
    pinLast: true,
    description: 'Online mathematics tutoring.',
    bullets: [
      'Tutored 100+ students in calculus, discrete mathematics and analytical skills.',
      'Tailors lessons to connect mathematical theory with engineering applications.',
    ],
    tags: ['Calculus', 'Discrete Mathematics', 'Mentoring'],
  },
  {
    id: 'octane-motors-ai-intern',
    role: 'AI Integration Intern',
    organization: 'Octane Motors',
    period: 'Jul 2026 – Aug 2026',
    start: '2026-07',
    end: '2026-08',
    location: 'Skardu, Pakistan',
    supervisors: 'Mr. Gohar Aman (CEO and Founder)',
    description: 'AI and digital tools for automotive workshop operations.',
    bullets: [
      'Developed an AI-powered workshop management system covering customer and vehicle records, job cards, invoicing and service workflows.',
      "Built the company's corporate website.",
      'Identified automation opportunities in automotive operations for upcoming projects.',
    ],
    tags: ['AI Integration', 'Web Development', 'Automotive'],
  },
  {
    id: 'youth-impact-ambassador',
    role: 'Campus Ambassador',
    organization: 'Youth Impact',
    period: 'Apr 2026 – Jun 2026',
    start: '2026-04',
    end: '2026-06',
    location: 'Remote, part-time',
    description: 'Markhor 2026 Youth Leadership Conference and Fellowship Program.',
    bullets: [
      'Represented Youth Impact at GIKI for the Markhor 2026 conference and fellowship.',
      'Led campus outreach, awareness campaigns and student engagement.',
    ],
    tags: ['Leadership', 'Outreach'],
  },
  {
    id: 'bsg-coordinator',
    role: 'Coordinator, Social Media and Business Development',
    organization: 'BSG Leadership',
    period: 'Nov 2025 – Dec 2025',
    start: '2025-11',
    end: '2025-12',
    description: 'Set up CRM tooling and digital workflows for the BSG leadership programme.',
    bullets: [
      'Configured CRM pipelines in Odoo, Kit and Notion with AI-assisted communication workflows.',
      'Ran social media and business development operations.',
    ],
    tags: ['CRM', 'Business Development', 'Communication'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'adaptive-delivery-drone',
    title: 'AI-Based Adaptive Control of Autonomous Delivery Drones',
    tagline: 'Final-year project: payload-aware autonomous hexacopter',
    status: 'In progress',
    statusNote: 'Simulation complete; hardware build and real-world comparison ongoing',
    team: 'Four-member team · Supervisor Dr. Husn-ul-Maab · Co-supervisors Dr. Fahad Bin Muslim and Dr. M. Irfan',
    problem:
      "Changing payloads shift a multirotor's centre of gravity and inertia, which fixed-gain PID control handles poorly, while delivery flights also need to detect and avoid obstacles.",
    description:
      'A hexacopter that keeps stable flight as its payload changes, detects obstacles and plans safe local paths. My part is the embedded flight-control architecture and the adaptive controller.',
    implementation: [
      'Pixhawk flight controller running PX4, with an NVIDIA Jetson companion computer for perception and planning.',
      'PX4–ROS 2 integration over the uXRCE-DDS bridge for state, sensor data and trajectory setpoints.',
      'Depth camera / LiDAR obstacle detection and local path planning by teammates.',
      'Model reference adaptive control (MRAC), evaluated against a baseline PID controller.',
    ],
    tags: ['PX4', 'ROS 2', 'Pixhawk', 'NVIDIA Jetson', 'MRAC', 'Embedded Systems'],
    image: '/projects/drone-mrac-diagram.png',
    imageAlt: 'Model reference adaptive control loop: reference model, controller, hexacopter and adaptation law',
    imageTheme: 'light',
    featured: true,
  },
  {
    id: 'silicon-research-copilot',
    title: 'Silicon Research Copilot',
    tagline: 'Citation-grounded research assistant for RISC-V, EDA and accelerator literature',
    status: 'Completed',
    period: '2026',
    team: 'With Sajjad Akbar Khan · DS462 Generative AI with LLMs, GIKI',
    problem:
      'General-purpose language models answer hardware research questions confidently but without sources, which makes their answers hard to trust or check.',
    description:
      'A retrieval-augmented assistant that answers from 16 research papers and cites the paper, section and page behind every claim, or says the evidence is insufficient.',
    implementation: [
      'Encoder-only, decoder-only and encoder–decoder Transformers written from scratch in PyTorch.',
      'PDF ingestion into 1,389 section- and page-aware chunks; FAISS + BM25 hybrid retrieval with an evidence threshold.',
      'Qwen2.5-0.5B-Instruct for generation, with a LoRA adapter fine-tuned on cited answers.',
      'Citation validation and claim-level verification, plus a 43-question evaluation benchmark.',
    ],
    results:
      'Retrieval raised key-fact recall from 0.15 (model alone) to 0.45, and every citation it produced pointed to a retrieved passage. The LoRA variant became over-cautious and refused 57% of answerable questions; this is documented as a failure case.',
    tags: ['PyTorch', 'Transformers', 'RAG', 'FAISS', 'BM25', 'LoRA', 'Hugging Face'],
    githubUrl: 'https://github.com/rehmatali609/Silicon-Research-Copilot',
    image: '/projects/silicon-copilot-architecture.png',
    imageAlt: 'Silicon Research Copilot pipeline: PDF ingestion, chunking, hybrid retrieval, language model and citation validation',
    imageTheme: 'light',
    featured: true,
  },
  {
    id: 'robot-shop-eks',
    title: 'E-Commerce Application on AWS EKS',
    tagline: "Kubernetes deployment of Stan's Robot Shop microservices",
    status: 'Completed',
    problem:
      'A polyglot microservices store needs orchestration, public ingress and persistent storage to run reliably on managed cloud infrastructure.',
    description:
      "Deployed Stan's Robot Shop, an open-source microservices e-commerce app, to Amazon EKS and documented the setup as a step-by-step runbook.",
    implementation: [
      'EKS cluster provisioned with eksctl; IAM OIDC provider for Kubernetes service accounts.',
      'AWS Load Balancer Controller exposing the web tier through an Application Load Balancer.',
      'EBS CSI driver providing persistent volumes for the Redis StatefulSet.',
      'Containerized services (Node.js, Java, Python, Go, PHP) with MongoDB, MySQL, Redis and RabbitMQ, deployed with Helm.',
    ],
    tags: ['AWS', 'Amazon EKS', 'Kubernetes', 'Helm', 'Docker', 'eksctl'],
    githubUrl: 'https://github.com/rehmatali609/E-Commerce-Application-Using-AWS-EKS',
    image: '/projects/robot-shop-eks-light.svg',
    imageDark: '/projects/robot-shop-eks.svg',
    imageAlt: 'Deployment diagram: users reach an Application Load Balancer, the web service and seven microservices with their data stores inside an EKS cluster',
    featured: true,
  },
  {
    id: 'dsp-radar',
    title: 'DSP Radar Processing Framework',
    tagline: 'Adaptive clutter mitigation and CFAR target detection',
    problem: 'Radar returns are dominated by clutter and noise, which hide weak targets.',
    description:
      'A MATLAB signal-processing chain that takes a transmitted LFM pulse through to detected targets.',
    implementation: [
      'LFM pulse generation and matched filtering with a Chebyshev window (41 dB sidelobe suppression).',
      'MTI filtering combined with LMS adaptive clutter cancellation.',
      'CA-, OS- and GO-CFAR detectors for constant-false-alarm-rate target detection.',
    ],
    tags: ['MATLAB', 'Signal Processing', 'LFM Waveforms', 'Adaptive Filtering', 'CFAR'],
    image: '/projects/dsp-radar-light.svg',
    imageDark: '/projects/dsp-radar.svg',
    imageAlt: 'Radar processing chain: LFM pulse, matched filter, MTI and LMS clutter cancellation, CFAR detection',
    featured: false,
  },
  {
    id: 'quantum-ai',
    title: 'Quantum-AI Hybrid Model',
    tagline: 'QuantumWealth AI: quantum-inspired portfolio optimisation with market sentiment',
    status: 'Hackathon prototype',
    award: '1st place, AI Quantum Leap 2025',
    team: 'Four-member team, equal contribution · with Sermad Mehdi, Syed Muhammad Naqi and Muhammad Mehdi Raza',
    problem:
      'Choosing a portfolio is a combinatorial selection problem, and expected returns also move with market sentiment that price data alone misses.',
    description:
      'A Streamlit app that selects a portfolio from eight large-cap stocks by solving a QUBO with simulated annealing, adjusts expected returns with news sentiment, and splits the investment by risk–return ratio.',
    implementation: [
      'Expected return and volatility estimated from one year of price data per stock.',
      'Hybrid sentiment score: 0.7 × pre-labelled news sentiment + 0.3 × DistilBERT (SST-2) via Hugging Face, added to expected returns.',
      'Asset selection (k = 5) formulated as a QUBO and solved with the D-Wave neal simulated-annealing sampler, a classical stand-in for quantum annealing.',
      'Funds weighted by return-to-volatility ratio and shown in an interactive Plotly dashboard.',
    ],
    results:
      'Working prototype that won first place. The repository contains no backtest of this code, so no speed or return figures are claimed here.',
    tags: ['Python', 'QUBO', 'Simulated Annealing', 'Hugging Face', 'Streamlit'],
    githubUrl: 'https://github.com/SermadMehdi/QuantumWealthAI',
    image: '/projects/quantum-ai-light.svg',
    imageDark: '/projects/quantum-ai.svg',
    imageAlt: 'Pipeline: price history and hybrid news sentiment feed sentiment-adjusted return and risk into a QUBO, solved by simulated annealing, then funds are allocated by return to volatility',
    featured: true,
  },
  {
    id: 'quicklearn',
    title: 'QuickLearn',
    tagline: 'AI lecture summariser and practice generator',
    status: 'Hackathon prototype',
    award: 'Best UI/UX, hackathon',
    description:
      'Full-stack app that transcribes lecture audio and video into study guides, key-term lists and practice quizzes, with PDF/DOCX export.',
    tags: ['React', 'TypeScript', 'Node.js', 'AssemblyAI', 'NLP'],
    featured: false,
  },
  {
    id: 'kirayadar',
    title: 'Kirayadar',
    tagline: 'FinTech rental trust and transparency platform',
    status: 'Hackathon prototype',
    award: '3rd place, Money Moves',
    description:
      'Built for the "Money Moves" hackathon to keep a shared ledger and handle disputes transparently between landlords and tenants.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    featured: false,
  },
  {
    id: 'colorchat',
    title: 'ColorChat',
    tagline: 'Real-time concurrent messaging platform',
    description:
      'Grew from a multi-threaded TCP server with a custom length-prefixed JSON protocol into a full-stack app with WebSockets, ORM persistence, read receipts and cross-machine deployment.',
    tags: ['Python', 'Flask', 'Socket.IO', 'SQLAlchemy', 'PostgreSQL'],
    featured: false,
  },
  {
    id: 'giksphere',
    title: 'GIKSphere',
    tagline: 'Campus social and moderation platform',
    description:
      'Campus network with authenticated profiles, discussion boards, direct messaging and an admin moderation panel, built on a 3NF database schema.',
    tags: ['Flask', 'PostgreSQL', 'JavaScript', 'DBMS'],
    featured: false,
  },
  {
    id: 'pca-stock',
    title: 'PCA for Stock Market Data',
    tagline: 'Covariance eigendecomposition framework',
    description:
      'Eigendecomposition framework retaining 85–90% of variance across multi-asset financial series, validated to 1e-13 numerical precision with robustness tests at 10 dB SNR.',
    tags: ['MATLAB', 'Linear Algebra', 'PCA', 'Numerical Methods'],
    featured: false,
  },
];

export const RESEARCH: ResearchProject = {
  title: 'Binary Code Analysis for Enhanced Security and Reliability in Embedded Systems',
  collaborators: 'ARES Research Group, GIK Institute × NESCOM',
  status: 'Ongoing',
  period: 'Mar 2026 – present',
  supervisors: 'Dr. Muhammad Irfan and Dr. Fahad Bin Muslim',
  overview:
    'Embedded firmware usually ships as compiled binaries, so security and correctness have to be checked at the binary level rather than in source code. This project studies how well that can be done today and applies formal methods to RISC-V firmware.',
  areas: [
    'Embedded systems security and reliability',
    'Binary code analysis',
    'Abstract interpretation',
    'Formal verification',
    'RISC-V firmware',
  ],
  objectives: [
    'Measure how faithfully binary analysis and reverse-engineering tools recover program structure from compiled C++ code.',
    'Identify security weaknesses that are visible at the binary level.',
    'Apply abstract interpretation and formal verification to RISC-V firmware.',
    'Develop SMT-based translation validation to check that compiled firmware preserves the semantics of its source.',
  ],
  phases: [
    {
      phase: 'Tool and vulnerability evaluation',
      details:
        'Comparative assessment of binary analysis frameworks, including OOAnalyzer and Ramblr, on compiled C++ codebases to measure recovery fidelity and identify security flaws.',
    },
    {
      phase: 'Formal verification and reliability validation',
      details:
        'Abstract interpretation and SMT-based translation validation to establish semantic equivalence and safety invariants in embedded firmware.',
    },
  ],
  tools: ['OOAnalyzer', 'Ramblr', 'SMT solvers', 'RISC-V'],
  tags: ['Embedded Security', 'Systems Reliability', 'Binary Analysis', 'Formal Verification', 'RISC-V', 'SMT Solvers'],
};

// level: 'hands-on' = used in a listed project, role or research; 'familiar' = coursework or introductory use.
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Digital Design & Hardware',
    skills: [
      { name: 'Verilog HDL', level: 'familiar' },
      { name: 'FPGA (Vivado)', level: 'familiar' },
      { name: 'Digital Logic Design', level: 'familiar' },
      { name: 'Microprocessor Interfacing', level: 'familiar' },
      { name: 'Multisim / Proteus', level: 'familiar' },
    ],
  },
  {
    category: 'Embedded Systems & Robotics',
    skills: [
      { name: 'Embedded C / C++', level: 'hands-on' },
      { name: 'Arduino & microcontrollers', level: 'hands-on' },
      { name: 'RISC-V firmware & assembly', level: 'hands-on' },
      { name: 'PX4 / Pixhawk', level: 'hands-on' },
      { name: 'ROS 2', level: 'hands-on' },
      { name: 'Keil uVision', level: 'familiar' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    skills: [
      { name: 'Python', level: 'hands-on' },
      { name: 'PyTorch', level: 'hands-on' },
      { name: 'LLMs & generative AI', level: 'hands-on' },
      { name: 'RAG (FAISS, BM25)', level: 'hands-on' },
      { name: 'LoRA fine-tuning', level: 'hands-on' },
      { name: 'Hugging Face', level: 'hands-on' },
      { name: 'NLP', level: 'hands-on' },
      { name: 'NumPy', level: 'hands-on' },
    ],
  },
  {
    category: 'Software Engineering',
    skills: [
      { name: 'C / C++', level: 'hands-on' },
      { name: 'JavaScript / TypeScript', level: 'hands-on' },
      { name: 'React / Next.js', level: 'hands-on' },
      { name: 'Node.js / Flask', level: 'hands-on' },
      { name: 'PostgreSQL / MySQL', level: 'hands-on' },
      { name: 'Git / GitHub', level: 'hands-on' },
      { name: 'Java', level: 'familiar' },
      { name: 'PHP', level: 'familiar' },
      { name: 'Data structures & algorithms', level: 'familiar' },
      { name: 'Object-oriented programming', level: 'familiar' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', level: 'hands-on' },
      { name: 'Amazon EKS', level: 'hands-on' },
      { name: 'Kubernetes & Helm', level: 'hands-on' },
      { name: 'Docker', level: 'hands-on' },
      { name: 'Linux / Bash', level: 'hands-on' },
    ],
  },
  {
    category: 'Research & Engineering Tools',
    skills: [
      { name: 'MATLAB', level: 'hands-on' },
      { name: 'Digital signal processing', level: 'hands-on' },
      { name: 'Binary analysis (OOAnalyzer, Ramblr)', level: 'hands-on' },
      { name: 'Formal verification & SMT solvers', level: 'hands-on' },
      { name: 'LaTeX (Overleaf)', level: 'hands-on' },
      { name: 'Figma', level: 'familiar' },
      { name: 'SolidWorks', level: 'familiar' },
    ],
  },
];

export const AWARDS: Award[] = [
  {
    title: '1st place, AI Quantum Leap 2025',
    subtitle: 'GDGoC GIKI hackathon · Quantum-AI Hybrid Model',
    group: 'competition',
  },
  {
    title: 'Best UI/UX award',
    subtitle: 'Hackathon · QuickLearn',
    group: 'competition',
  },
  {
    title: '3rd place, Money Moves hackathon',
    subtitle: 'Kirayadar',
    group: 'competition',
  },
  {
    title: 'Event Head, Techno Robotics Workshop',
    subtitle: 'Team Techno · 3-day hands-on workshop · Nov 2025',
    group: 'leadership',
  },
  {
    title: "Technical operations, SoftCom '26",
    subtitle: 'ACM GIKI Chapter · 30+ competing teams',
    group: 'leadership',
  },
  {
    title: 'Misaali Uqaabi',
    subtitle: 'BSG × Dalda Foundation Trust Youth Leadership Program · Dec 2025',
    group: 'leadership',
  },
  {
    title: 'Volunteer of the Year',
    subtitle: 'ACM GIKI Chapter · Sep 2023',
    group: 'leadership',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    number: 1,
    title: 'Misaali Uqaabi - Certificate of Achievement',
    issuer: 'BSG Leadership',
    date: 'Issued Dec 2025',
    skills: ['Active Learning', 'Communication and soft skill', '+12 skills'],
    description: 'Recognized, Misaali Uqaabi, my capability in learning and participating in activities during the three-month Youth Leadership Development Program, I actively engaged.',
    category: 'Leadership & Soft Skills',
    highlight: true
  },
  {
    id: 'cert-2',
    number: 2,
    title: 'Uqaab Youth Leadership Development Program Participation Certificate',
    issuer: 'Dalda Foundation Trust',
    skills: ['Self-confidence', 'Self Learning', '+5 skills'],
    description: 'During the three-month Youth Leadership Development Program Certificate, I actively engaged in learning activities grounded in the Quran and Sunnah.',
    category: 'Leadership & Soft Skills',
    highlight: true
  },
  {
    id: 'cert-3',
    number: 3,
    title: 'ARVR and Digital Twin Workshop - GIKI',
    issuer: 'Ghulam Ishaq Khan Institute of Engineering Sciences and Technology',
    date: 'Issued Oct 2024',
    skills: ['Interpersonal Skills', 'Communication', '+2 skills'],
    description: 'Gained hands-on experience on the usage of AR/VR gadgets and attended sessions for various professionals.',
    category: 'Technical & Workshops'
  },
  {
    id: 'cert-4',
    number: 4,
    title: 'Certificate of Achievement – Micathon (Hackathon)',
    issuer: 'Microsoft Club-GIKI',
    date: 'Issued Mar 2025',
    skills: ['Team Collaboration', 'Teamwork', '+1 skill'],
    description: 'Awarded a certificate of achievement to our team, Tri Meca, proudly presenting our project and winning Best UX/UI Design.',
    category: 'Hackathons & Competitions',
    highlight: true
  },
  {
    id: 'cert-5',
    number: 5,
    title: 'Certificate of Appreciation – Intellectual Excellence Certificate 2023-24',
    issuer: 'Ghulam Ishaq Khan Institute of Engineering Sciences and Technology',
    date: 'Issued Feb 2024',
    skills: ['Leadership', 'Organization Skills', '+2 skills'],
    description: 'GIK Institute recognized my participation in Intellectual Excellence 2023-24 and co-curricular activities during my academic journey. Received recognition certificate by Pro-Rector.',
    category: 'Leadership & Soft Skills',
    highlight: true
  },
  {
    id: 'cert-6',
    number: 6,
    title: 'Certificate of Team Member – Techno',
    issuer: 'Team Techno',
    date: 'Issued Sep 2023',
    skills: ['Team Collaboration', 'Team work', '+2 skills'],
    description: 'Recognized for active involvement and service as a member of Team Techno in managing and organizing technical events.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-7',
    number: 7,
    title: 'Certificate of Participation – Habib University TOPS',
    issuer: 'Habib University',
    date: 'Issued May 2023',
    skills: ['Interpersonal Skills', 'Organization Skills', '+2 skills'],
    description: 'Awarded for participation in the Habib University Talent Outreach Promotion and Support (TOPS) program.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-8',
    number: 8,
    title: 'Certificate of Participation – C++ Workshop',
    issuer: 'ACM Student Chapter GIKI',
    date: 'Issued Nov 2023',
    description: 'Participated in a 3-day C++ workshop organized by ACM GIKI Chapter, focused on programming fundamentals and practical implementation.',
    category: 'Technical & Workshops',
  },
  {
    id: 'cert-9',
    number: 9,
    title: 'Certificate of Volunteer Member',
    issuer: 'ACM Student Chapter GIKI',
    date: 'Issued Sep 2023',
    skills: ['Team Collaboration', 'Team work', '+1 skill'],
    description: 'Awarded for being selected as Volunteer of the Year – ACM GIKI Chapter for outstanding contributions and services to the ACM GIKI Chapter.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-10',
    number: 10,
    title: 'Certificate of Participation - Masterchef Competition',
    issuer: 'Character Building Society | CBS GIKI',
    date: 'Issued Dec 2024',
    skills: ['Event Management', 'Team Collaboration', '+1 skill'],
    description: 'Awarded for active participation in Master Chef TEDx event organized under TEDx GIKI, contributing to event execution and team coordination.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-11',
    number: 11,
    title: 'Certificate of Participation in Workshop - IEEE',
    issuer: 'Ghulam Ishaq Khan Institute of Engineering Sciences and Technology',
    date: 'Issued Nov 2024',
    skills: ['Team Workshops', 'IC Design'],
    description: 'Participated in an IEEE "State of the Art in IC Design & Verification Trends" workshop focused on modern trends in IC design and verification.',
    category: 'Technical & Workshops',
  },
  {
    id: 'cert-12',
    number: 12,
    title: 'Certificate of Appreciation - Event Head',
    issuer: 'Team Techno',
    date: 'Issued Nov 2025',
    skills: ['Team Collaboration', 'Team Workshops', '+2 skills'],
    description: 'Awarded for exemplary dedication and active contribution as a Lead & Head in the 3-day Techno Robotic workshop. Recognized for engagement and teamwork.',
    category: 'Technical & Workshops',
    highlight: true,
  },
  {
    id: 'cert-13',
    number: 13,
    title: 'Above All - Certificate of Appreciation',
    issuer: 'Above All Event Management & Branding Solution Company',
    date: 'Issued Dec 2018',
    description: 'Certificate of Appreciation, awarded for participating in "the first Annual All Baltistan Naatia Competition 2018-2019".',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-14',
    number: 14,
    title: 'Certificate of Appreciation',
    issuer: 'FKR Social Forum Skardu',
    date: 'Issued Apr 2018',
    description: 'Awarded a certificate of appreciation when I recited Surah Kausar at the opening talk show of FKR social forum Skardu.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-15',
    number: 15,
    title: 'Certificate of Appreciation',
    issuer: 'Army Public School',
    date: 'Issued Mar 2016',
    description: 'Certificate of appreciation, awarded as a group member participating in Youm-e-Pakistan Milinaghma.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-16',
    number: 16,
    title: 'Naatia Competition',
    issuer: 'Army Public School - (APSACS)',
    date: 'Issued Jul 2019',
    description: 'Certificate of appreciation for Inter House Naatia Competition 2019, secured 3rd best reciter of Naat-e-Shareef.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-17',
    number: 17,
    title: 'Art and Science Exhibition',
    issuer: 'Army Public School - (APSACS)',
    date: 'Issued Nov 2018',
    description: 'Art and Science Exhibition 2018. Certificate of appreciation in which our team constructed a remote-controlled robot.',
    category: 'Technical & Workshops',
  },
  {
    id: 'cert-18',
    number: 18,
    title: 'Naatia Competition 2016',
    issuer: 'Army Public School - (APSACS)',
    date: 'Issued Sep 2016',
    description: 'Inter House Naatia Competition 2016, where I secured 2nd position.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-19',
    number: 19,
    title: 'Outstanding Result',
    issuer: 'Army Public School - (APSACS)',
    date: 'Issued Dec 2016',
    description: 'Certification for achieving outstanding marks in class at school, proving hard work and academic dedication.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-20',
    number: 20,
    title: 'SOLIDWORKS Certifications',
    issuer: 'ASME GIKI Student Chapter',
    date: 'Issued Oct 2024',
    skills: ['Active Learning', 'Self Learning', '+2 skills'],
    description: 'Certification for successfully attending the four-day SolidWorks CAD workshop organized by ASME GIKI Chapter.',
    category: 'Technical & Workshops',
  },
  {
    id: 'cert-21',
    number: 21,
    title: 'SWO Debate Competition',
    issuer: 'Student Welfare Organization Baltistan',
    date: 'Issued 2019',
    description: 'Certificate of appreciation, awarded as a debate advisor participant in SWO All Baltistan Inter Schools Debate Competition 2019.',
    category: 'Leadership & Soft Skills',
  },
  {
    id: 'cert-22',
    number: 22,
    title: 'AI For Everyone',
    issuer: 'United Latinx Students Association / DeepLearning.AI / Coursera',
    date: 'Issued Jan 2025',
    credentialId: 'WMPHKM4WARKS',
    skills: ['Artificial Intelligence (AI)', 'Machine Learning', '+1 skill'],
    description: 'Learned Artificial Intelligence, Machine Learning, and Deep Learning concepts with real-world applications.',
    category: 'AI & Data Science',
    highlight: true,
  },
  {
    id: 'cert-23',
    number: 23,
    title: 'Video editing, animation and vlogging',
    issuer: 'DigiSkills.pk',
    date: 'Issued Feb 2023',
    skills: ['Video Editing', 'Animation', 'Vlogging', '+7 skills'],
    description: 'Successfully completed training in Video Editing, Animation, and Vlogging under the DigiSkills Training Program (DSTP2.0-Batch-03).',
    category: 'Design & Media',
  },
  {
    id: 'cert-24',
    number: 24,
    title: 'Graphic Designing',
    issuer: 'DigiSkills.pk',
    date: 'Issued Oct 2022',
    skills: ['Logo Design', 'Graphic Design', '+5 skills'],
    description: 'Mastered Graphic Design, Adobe Illustrator, Photoshop, Media Encoder, After Effects, and Premiere Pro.',
    category: 'Design & Media',
  },
  {
    id: 'cert-25',
    number: 25,
    title: 'Foundations of User Experience (UX) Design',
    issuer: 'Google / Coursera',
    date: 'Issued Jul 2024',
    credentialId: '2ZUS97GTDK8',
    skills: ['User Experience (UX)', 'User Interface Design', '+2 skills'],
    description: 'Understanding user needs and behaviors, wireframing, prototyping, and user-centered design principles.',
    category: 'Design & Media',
    highlight: true,
  },
  {
    id: 'cert-26',
    number: 26,
    title: 'How to design Facebook and IG stories using Canva',
    issuer: 'Daleela Project Network',
    date: 'Issued Nov 2024',
    credentialId: 'RD7XEBWQBN6',
    skills: ['Social Media Advertising', 'Social Media Graphic Design', '+1 skill'],
    description: 'Designing high-converting graphics and dynamic story assets for Instagram and Facebook marketing.',
    category: 'Design & Media',
  },
  {
    id: 'cert-27',
    number: 27,
    title: 'Technical Support Fundamentals',
    issuer: 'Google / Coursera',
    date: 'Issued Aug 2024',
    credentialId: 'CVFVLJ4DW6C4R',
    skills: ['Technical Support', 'Help Desk Support', '+7 skills'],
    description: 'Equipped with essential IT support skills including system troubleshooting, networking, customer service, and OS management.',
    category: 'Technical & Workshops',
  }
];

export const STATS_LABELS: StatLabel[] = [
  {
    label: 'Experiences',
    value: '10+',
    targetId: 'experience',
    description: 'R&D, Internships, Leadership & Technical Roles',
    iconName: 'Briefcase'
  },
  {
    label: 'Certificates',
    value: '25+',
    targetId: 'certifications',
    description: 'Google, DeepLearning.AI, GIKI & Institute Credentials',
    iconName: 'Award'
  },
  {
    label: 'Projects',
    value: '15+',
    targetId: 'projects',
    description: 'Full-Stack Apps, Quantum AI, DSP & Hardware Firmware',
    iconName: 'FolderGit2'
  },
  {
    label: 'Hackathons',
    value: '3',
    targetId: 'awards',
    description: '1st Place Quantum-AI, Best UI/UX & FinTech Winners',
    iconName: 'Trophy'
  },
  {
    label: 'Skills',
    value: '50+',
    targetId: 'skills',
    description: 'Languages, Web Tech, FPGA/EDA & AI/ML Tools',
    iconName: 'Cpu'
  }
];

export const RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec-zaheer-ahmed',
    name: 'Zaheer Ahmed',
    isVerified: true,
    connection: '1st',
    role: 'Computer Engineer',
    dateAndRelation: "February 5, 2026, Zaheer was Rehmat's teacher",
    text: [
      'A hardworking and dedicated student.'
    ],
    initials: 'ZA'
  },
  {
    id: 'rec-ahmar-rashid',
    name: 'Ahmar Rashid',
    isVerified: false,
    connection: '1st',
    role: 'Building @Meddixa | Founder & CEO @Anthrove | Professor @FCSE, GIK Institute',
    dateAndRelation: "January 29, 2026, Ahmar was Rehmat's teacher",
    text: [
      'Rehmat Ali has an impressive portforlio, masha Allah.',
      'I hope and beleive he will grow a lot in his career, insha Allah.'
    ],
    initials: 'AR'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'TikTok',
    url: 'https://vt.tiktok.com/ZSCmYe92H/',
    icon: 'tiktok',
    handle: '@vt.tiktok'
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/aley.rhmt',
    icon: 'instagram',
    handle: '@aley.rhmt'
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@rehmatali1512',
    icon: 'youtube',
    handle: '@rehmatali1512'
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/share/1Fps1TUUjS/',
    icon: 'facebook',
    handle: 'Rehmat Ali'
  },
  {
    name: 'X (Twitter)',
    url: 'https://x.com/rehmAtLI',
    icon: 'twitter',
    handle: '@rehmAtLI'
  }
];

export const FEATURED_PROOFS = [
  {
    id: 'proof-1',
    title: 'Team Techno Event Head Recognition',
    subtitle: 'Team Techno Workshop Lead & Event Head Certificate Presentation',
    image: '/honors/team-techno-ideathon-head.png',
    category: 'Leadership & Event Head',
    date: '2025'
  },
  {
    id: 'proof-2',
    title: 'Misaali Uqaabi Leadership Honor',
    subtitle: 'Misaali Uqaabi Excellence Honor Banner (BSG & Dalda Foundation Trust)',
    image: '/honors/misaali-uqaabi-bsg.jpg',
    category: 'Excellence Award',
    date: '2025'
  },
  {
    id: 'proof-3',
    title: 'AI Quantum Leap 2025 Hackathon',
    subtitle: 'GDGoC GIKI AI Quantum Leap 1st Place & Participation Certificates + Stage Award',
    image: '/honors/ai-quantum-leap-2025.png',
    category: 'Hackathon Award',
    date: '2025'
  },
  {
    id: 'proof-4',
    title: 'AR/VR & Digital Twin Workshop',
    subtitle: 'AR/VR & Digital Twin Workshop Certificate @ GIKI',
    image: '/honors/arvr-workshop-giki.jpg',
    category: 'Workshop Certificate',
    date: '2024'
  },
  {
    id: 'proof-5',
    title: 'Wilayat Coders Hackathon Award',
    subtitle: 'Wilayat Coders Team Award Presentation with GIKI Leadership',
    image: '/honors/wilayat-coders-award.jpg',
    category: 'Hackathon Award',
    date: '2024 - 2025'
  }
];


export const EDUCATION = [
  {
    degree: 'B.S. Computer Engineering',
    institution: 'Ghulam Ishaq Khan Institute of Engineering Sciences and Technology (GIKI)',
    period: '2023 – 2027',
    expected: 'Expected graduation 2027',
  },
];

export const SCHOLARSHIPS = [
  {
    title: 'Dalda Foundation Trust Scholarship',
    detail: 'Held since matriculation; continuing.',
  },
  {
    title: 'Fauji Foundation Trust Scholarship',
    detail: 'Held since matriculation; continuing.',
  },
  {
    title: 'GIK Alumni Association Scholarship',
    detail: 'Received in second year and again in the final (fourth) year, renewed after academic improvement.',
  },
];

export const ACADEMIC_RECOGNITION = [
  {
    title: 'Intellectual Excellence Certificate 2023–24',
    detail: 'GIK Institute · presented by the Pro-Rector · Feb 2024',
  },
];

// Certificates already shown elsewhere on the page (awards, education), hidden from the certificate list to avoid duplicates.
export const CERTIFICATES_SHOWN_ELSEWHERE = ['cert-1', 'cert-5', 'cert-9', 'cert-12'];
