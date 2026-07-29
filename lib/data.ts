import { ExperienceItem, Project, SkillCategory, Award, ResearchProject, Certification } from './types';

export const PERSONAL_INFO = {
  name: 'Rehmat Ali',
  role: 'Computer Engineering Undergraduate @ GIKI',
  roleLine: 'Building across software, embedded systems & AI',
  summary: 'Moves across the stack from RISC-V firmware to full-stack web apps, with research in embedded systems security and a track record of shipping at hackathons.',
  location: 'Skardu, Gilgit-Baltistan, Pakistan',
  email: 'rehmatalisabiry202@gmail.com',
  linkedin: 'https://linkedin.com/in/rehmat-ali-49a09932b',
  github: 'https://github.com/rehmatali609',
  resumeUrl: 'https://drive.google.com/drive/folders/1SfJjzSFz6LdsbG2jBFS8O64u4PtbpMuS?usp=sharing',
  about: "Hi there! I am a Computer Engineering undergraduate at GIK Institute with hands-on experience across software, hardware, and AI domains. I have built and shipped full-stack web applications, worked with embedded systems and FPGA toolchains, and applied AI/ML techniques across real projects and research. As a 3× hackathon winner and active contributor to a formal binary code analysis research group, I am comfortable moving between layers of the stack — from low-level firmware to production web backends — and eager to contribute in a high-impact technical environment.",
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
    id: 'octane-motors-ai-intern',
    role: 'AI Integration Intern',
    organization: 'Octane Motors Enterprises (Pvt) Ltd',
    period: 'Jul 2026 – Present',
    supervisors: 'Mr. Gohar Aman (CEO & Founder)',
    description: 'Engaged in R&D (AI & Automotive) department integrating cutting-edge artificial intelligence solutions into automotive systems.',
    bullets: [
      'Integrating cutting-edge AI models and machine learning pipelines into smart automotive systems and vehicle operations.',
      'Developing AI-driven modules for predictive vehicle maintenance, intelligent diagnostics, and telemetry data analytics.',
      'Architecting automation workflows and embedded AI applications under the R&D Automotive division.'
    ],
    tags: ['AI Integration', 'Automotive Systems', 'Predictive Maintenance', 'Data Analytics', 'Smart Vehicle Automation']
  },

  {
    id: 'ares-researcher',
    role: 'Undergraduate Researcher',
    organization: 'ARES Research Group, GIKI',
    period: 'Mar 2026 – Present',
    supervisors: 'Dr. Muhammad Irfan & Dr. Fahad Bin Muslim',
    description: 'Contributing to binary code analysis research focused on security and reliability in embedded systems.',
    bullets: [
      'Evaluating binary analysis tooling (OOAnalyzer, Ramblr) on compiled C++ codebases.',
      'Applying abstract interpretation and formal verification techniques to RISC-V firmware target architectures.',
      'Developing SMT-based translation validation workflows for verified firmware compilation.'
    ],
    tags: ['RISC-V', 'Binary Analysis', 'Formal Verification', 'C++', 'SMT Solvers']
  },
  {
    id: 'techno-director',
    role: 'Director Programming',
    organization: 'Team Techno GIKI',
    period: '2023 – Present',
    supervisors: undefined,
    description: 'Lead embedded systems programming and robotics control algorithms for institute competitions.',
    bullets: [
      'Architected programming modules for RC Cars, Line Following Robots, and Obstacle Avoidance systems using Arduino & Embedded C.',
      'Organized and led an intensive 3-day hands-on robotics programming workshop for 25+ students.'
    ],
    tags: ['Embedded C', 'Arduino', 'Robotics', 'Microcontrollers', 'PID Control']
  },
  {
    id: 'acm-executive',
    role: 'Executive Committee Member',
    organization: 'ACM GIKI Chapter',
    period: '2023 – Present',
    supervisors: undefined,
    description: 'Drive technical workshops and flagship competitive programming events on campus.',
    bullets: [
      'Managed end-to-end technical operations for SoftCom \'26 hosting 30+ competing teams.',
      'Designed curriculum and led interactive C++ algorithm workshops and hackathons.'
    ],
    tags: ['C++', 'Competitive Programming', 'Event Management', 'SoftCom \'26']
  },
  {
    id: 'bsg-coordinator',
    role: 'Coordinator, Social Media & Business Development',
    organization: 'BSG Leadership',
    period: 'Nov 2025 – Dec 2025',
    supervisors: undefined,
    description: 'Streamlined operational communications and customer relationships using AI tools.',
    bullets: [
      'Configured CRM pipelines and integrated AI-assisted communication workflows for partner engagement.'
    ],
    tags: ['CRM Setup', 'AI Workflows', 'Business Development']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'colorchat',
    title: 'ColorChat',
    tagline: 'Real-Time Concurrent Messaging Platform',
    description: 'Evolved from a multi-threaded TCP server with custom length-prefixed JSON protocol into a full-stack platform with WebSockets, ORM persistence, read receipts, and cross-machine deployment.',
    tags: ['Flask', 'Socket.IO', 'SQLAlchemy', 'PostgreSQL', 'Python', 'JavaScript'],
    githubUrl: '#',
    liveUrl: '#',
    featured: true
  },
  {
    id: 'quicklearn',
    title: 'QuickLearn',
    tagline: 'AI Lecture Summarizer & Practice Generator',
    description: 'Full-stack application transcribing raw audio/video lectures into structured study guides, key term extractions, and automated practice quizzes with PDF/DOCX export.',
    tags: ['React', 'TypeScript', 'Node.js', 'AssemblyAI', 'NLP'],
    award: 'Best UI/UX Award @ Hackathon',
    githubUrl: '#',
    liveUrl: '#',
    featured: true
  },
  {
    id: 'quantum-ai',
    title: 'Quantum-AI Hybrid Model',
    tagline: 'Superposition Portfolio Optimization Tool',
    description: 'Combines QUBO quantum optimization with NLP market sentiment analysis for large-scale portfolio management — achieving 50x processing speedup and 10% higher ROI across 10,000+ assets.',
    tags: ['QUBO', 'NLP', 'Python', 'Quantum Simulation', 'Financial Engineering'],
    award: '1st Place Winner @ Hackathon',
    githubUrl: '#',
    liveUrl: '#',
    featured: true
  },
  {
    id: 'kirayadar',
    title: 'Kirayadar',
    tagline: 'FinTech Rental Trust & Transparency Platform',
    description: 'Built under the "Money Moves" hackathon theme to enforce ledger accountability and transparent dispute mitigation between residential landlords and tenants.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'FinTech', 'REST API'],
    award: '3rd Place Finish @ Money Moves',
    githubUrl: '#',
    liveUrl: '#',
    featured: false
  },
  {
    id: 'giksphere',
    title: 'GIKSphere',
    tagline: 'Normalized Campus Social & Moderation Platform',
    description: 'Full-stack campus network featuring authenticated user profiles, categorized discussion boards, direct messaging, and an admin moderation panel built on a 3NF DBMS schema.',
    tags: ['Flask', 'PostgreSQL', 'HTML/CSS', 'JavaScript', 'DBMS'],
    githubUrl: '#',
    liveUrl: '#',
    featured: false
  },
  {
    id: 'dsp-radar',
    title: 'DSP Radar Processing Framework',
    tagline: 'Adaptive Clutter Mitigation & CFAR Target Detection',
    description: 'MATLAB DSP suite implementing LFM pulse generation, Chebyshev windowed matched filtering (41 dB sidelobe suppression), MTI + LMS clutter cancellation, and CA/OS/GO-CFAR detection.',
    tags: ['MATLAB', 'Digital Signal Processing', 'LFM Waveforms', 'Adaptive Filtering', 'CFAR'],
    githubUrl: '#',
    featured: false
  },
  {
    id: 'pca-stock',
    title: 'PCA Stock Market Dimensionality Reduction',
    tagline: 'High-Precision Covariance Eigendecomposition Framework',
    description: 'Eigendecomposition framework retaining 85–90% variance across multi-asset financial series, validated to 1e-13 numerical precision with robustness testing at 10 dB SNR.',
    tags: ['MATLAB', 'Linear Algebra', 'PCA', 'Data Analysis', 'Numerical Methods'],
    githubUrl: '#',
    featured: false
  }
];

export const RESEARCH: ResearchProject = {
  title: 'Advanced Binary Code Analysis for Enhanced Security & Reliability in Embedded Systems',
  collaborators: 'ARES Group, GIKI × NESCOM',
  overview: 'Dual-phase research targeting the security and formal correctness of compiled binary firmware operating on embedded RISC-V architectures.',
  phases: [
    {
      phase: 'Phase 1: Empirical Tool Evaluation',
      details: 'Comparative assessment of reverse-engineering and binary analysis frameworks (including OOAnalyzer and Ramblr) on optimized C++ binaries to measure recovery fidelity.'
    },
    {
      phase: 'Phase 2: Formal Verification & Validation',
      details: 'Applying abstract interpretation methods and SMT-based translation validation to prove semantic equivalence and safety invariants in RISC-V machine code.'
    }
  ],
  tags: ['RISC-V', 'Binary Analysis', 'Formal Verification', 'Abstract Interpretation', 'SMT Solvers', 'Embedded Security']
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'PHP', 'RISC-V Assembly', 'Verilog HDL']
  },
  {
    category: 'Web & Software',
    skills: ['React', 'Next.js', 'Node.js', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'MySQL', 'REST APIs', 'WebSockets']
  },
  {
    category: 'Hardware & EDA',
    skills: ['Vivado (FPGA)', 'Arduino IDE', 'Keil uVision', 'Multisim / Proteus', 'SolidWorks']
  },
  {
    category: 'AI/ML & Data',
    skills: ['MATLAB', 'NumPy', 'AssemblyAI', 'QUBO Optimization', 'NLP', 'PCA', 'Signal Processing']
  },
  {
    category: 'Tools & Workflow',
    skills: ['Git / GitHub', 'VS Code', 'Figma', 'Linux (Bash)', 'Overleaf (LaTeX)']
  }
];

export const AWARDS: Award[] = [
  {
    title: '3× Hackathon Winner',
    subtitle: '1st Place Quantum-AI Portfolio Tool, Best UI/UX QuickLearn, 3rd Place Kirayadar',
    highlight: true
  },
  {
    title: 'Intellectual Excellence Certificate',
    subtitle: 'Ghulam Ishaq Khan Institute (GIKI)',
    highlight: true
  },
  {
    title: 'Misaali Uqaabi',
    subtitle: 'DFT x BSG Leadership Program Excellence Award',
    highlight: false
  },
  {
    title: 'Workshop Lead & Event Head Recognition',
    subtitle: 'SoftCom \'26 Technical Operations & Techno Robotics Workshop',
    highlight: false
  },
  {
    title: 'DFT Scholarship Holder',
    subtitle: 'Merit-Based Academic Scholarship at GIKI',
    highlight: false
  }
];

export const CERTIFICATIONS: Certification[] = [
  // AI & Machine Learning
  {
    id: 'intro-to-gen-ai',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud / Coursera',
    category: 'AI & Machine Learning',
    skills: ['Generative AI', 'Large Language Models'],
    highlight: true,
  },
  {
    id: 'gen-ai-fundamentals',
    title: 'Generative AI Fundamentals Specialization',
    issuer: 'Google Cloud / Coursera',
    category: 'AI & Machine Learning',
    skills: ['LLMs', 'Prompt Engineering', 'Generative AI'],
    highlight: true,
  },
  {
    id: 'intro-llm',
    title: 'Introduction to Large Language Models',
    issuer: 'Google Cloud',
    category: 'AI & Machine Learning',
    skills: ['LLMs', 'Transformer Models'],
  },
  {
    id: 'attention-mechanism',
    title: 'Attention Mechanism & Sequence Models',
    issuer: 'Google Cloud',
    category: 'AI & Machine Learning',
    skills: ['Attention Mechanism', 'Deep Learning'],
  },
  {
    id: 'encoder-decoder',
    title: 'Encoder-Decoder Architecture',
    issuer: 'Google Cloud',
    category: 'AI & Machine Learning',
    skills: ['Encoder-Decoder', 'Seq2Seq'],
  },
  {
    id: 'transformer-bert',
    title: 'Transformer Models and BERT Model',
    issuer: 'Google Cloud',
    category: 'AI & Machine Learning',
    skills: ['BERT', 'Transformers', 'NLP'],
    highlight: true,
  },
  {
    id: 'image-captioning',
    title: 'Create Image Captioning Models',
    issuer: 'Google Cloud',
    category: 'AI & Machine Learning',
    skills: ['Computer Vision', 'Multimodal AI'],
  },
  {
    id: 'gen-ai-prompt-eng',
    title: 'Generative AI: Prompt Engineering Concepts',
    issuer: 'IBM / Coursera',
    category: 'AI & Machine Learning',
    skills: ['Prompt Engineering', 'AI Applications'],
  },
  {
    id: 'intro-ai-ibm',
    title: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM / Coursera',
    category: 'AI & Machine Learning',
    skills: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'python-data-science-ai',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM / Coursera',
    category: 'AI & Machine Learning',
    skills: ['Python', 'Data Science', 'Pandas', 'NumPy'],
    highlight: true,
  },

  // Software & Web Engineering
  {
    id: 'backend-node-express',
    title: 'Developing Back-End Apps with Node.js and Express',
    issuer: 'IBM / Coursera',
    category: 'Software & Web Engineering',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Backend'],
    highlight: true,
  },
  {
    id: 'frontend-react',
    title: 'Developing Front-End Apps with React',
    issuer: 'IBM / Coursera',
    category: 'Software & Web Engineering',
    skills: ['React.js', 'JSX', 'State Management', 'Frontend'],
    highlight: true,
  },
  {
    id: 'ai-microservices-serverless',
    title: 'AI Application Development with Microservices & Serverless',
    issuer: 'IBM / Coursera',
    category: 'Software & Web Engineering',
    skills: ['Microservices', 'Serverless', 'Docker', 'Cloud Architecture'],
  },
  {
    id: 'python-project-ai-app',
    title: 'Python Project for AI & Application Development',
    issuer: 'IBM / Coursera',
    category: 'Software & Web Engineering',
    skills: ['Python', 'App Development', 'Flask'],
  },
  {
    id: 'web-dev-html-css-js',
    title: 'Introduction to Web Development with HTML, CSS, JavaScript',
    issuer: 'IBM / Coursera',
    category: 'Software & Web Engineering',
    skills: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'git-github-essentials',
    title: 'Git and GitHub Essentials',
    issuer: 'IBM / Coursera',
    category: 'Software & Web Engineering',
    skills: ['Git', 'GitHub', 'Version Control'],
  },

  // Leadership & Workshops
  {
    id: 'robotics-workshop-lead',
    title: 'Robotics & Embedded Systems Programming Workshop Lead',
    issuer: 'Team Techno GIKI',
    category: 'Leadership & Workshops',
    skills: ['Workshop Facilitation', 'Embedded Systems', 'Arduino', 'Mentorship'],
    highlight: true,
  },
  {
    id: 'softcom-26-tech-head',
    title: 'SoftCom \'26 Technical Operations Head & Competition Manager',
    issuer: 'ACM GIKI Chapter',
    category: 'Leadership & Workshops',
    skills: ['Technical Operations', 'Event Lead', 'Competitive Programming'],
    highlight: true,
  },
  {
    id: 'bsg-misaali-uqaabi',
    title: 'Misaali Uqaabi & Leadership Excellence Certificate',
    issuer: 'DFT x BSG Leadership Program',
    category: 'Leadership & Workshops',
    skills: ['Leadership', 'Business Development', 'Strategic Management'],
  }
];

