import { ExperienceItem, Project, SkillCategory, Award, ResearchProject, Certification, StatLabel, Recommendation, SocialLink } from './types';

export const PERSONAL_INFO = {
  name: 'Rehmat Ali',
  role: 'Computer Engineering, GIK Institute',
  headline: 'Computer engineer working on embedded systems security, RISC-V firmware verification and applied machine learning.',
  intro:
    'I am a Computer Engineering undergraduate at GIK Institute and an undergraduate researcher in the ARES Research Group, where I work on binary code analysis and formal verification for embedded firmware. Alongside research I build software and ML systems, from full-stack applications to a retrieval-augmented assistant for hardware research papers.',
  availability: "Open to Master's research positions and hardware, embedded and software internships",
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
    id: 'octane-motors-ai-intern',
    role: 'AI Integration Intern',
    organization: 'Octane Motors',
    period: 'Jul 2026 – Aug 2026',
    supervisors: 'Mr. Gohar Aman (CEO & Founder)',
    location: 'Skardu, Pakistan',
    description: 'Built AI and digital solutions for automotive operations, including workshop management, web presence, and future automation initiatives.',
    bullets: [
      'Developed an AI-powered Workshop Management System to digitize customer and vehicle records, job cards, invoicing, and service workflows.',
      'Developed the Octane Motors corporate website using modern web technologies and responsive UI practices.',
      'Researched AI applications in automotive operations and upcoming projects, identifying opportunities for automation and digital transformation.'
    ],
    tags: ['AI Integration', 'Workshop Management', 'Web Development', 'Automotive AI', 'Digital Transformation']
  },
  {
    id: 'ares-researcher',
    role: 'Undergraduate Researcher',
    organization: 'ARES Research Group, GIKI',
    period: 'Mar 2026 – Present',
    supervisors: 'Dr. Muhammad Irfan & Dr. Fahad Bin Muslim',
    description: 'Contributing to research focused primarily on embedded systems security and reliability through formal binary code analysis.',
    bullets: [
      'Researching formal methods and binary code analysis techniques to enhance embedded systems security & reliability.',
      'Evaluating reverse-engineering and binary analysis tooling (OOAnalyzer, Ramblr) on compiled C++ codebases.',
      'Applying abstract interpretation and formal verification techniques to RISC-V firmware target architectures.',
      'Developing SMT-based translation validation workflows for verified firmware compilation.'
    ],
    tags: ['Embedded Security', 'Systems Reliability', 'Binary Analysis', 'Formal Verification', 'RISC-V', 'SMT Solvers']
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
    role: 'Executive Council Member',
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
    role: 'Coordinator, Social Media and Business Development',
    organization: 'BSG Leadership',
    period: 'Nov 2025 – Dec 2025',
    supervisors: undefined,
    description: 'Set up CRM tooling and digital workflows for the BSG leadership programme.',
    bullets: [
      'Configured CRM pipelines (Odoo, Kit, Notion) and integrated AI-assisted communication workflows for partner engagement.',
      'Drove digital organization, social media strategies, and business development operations.'
    ],
    tags: ['CRM Setting (Odoo/Notion)', 'AI Workflows', 'Business Development', 'Communication']
  },
  {
    id: 'youth-impact-ambassador',
    role: 'Campus Ambassador',
    organization: 'Youth Impact · Part-time',
    period: 'Apr 2026 – Jun 2026 · 3 mos',
    location: 'Pakistan · Remote',
    description: 'Markhor 2026 Youth Leadership Conference & Fellowship Program. Selected as Campus Ambassador for Markhor Conference 2026, leading campus outreach, awareness campaigns, and student engagement initiatives at GIKI.',
    bullets: [
      'Represented Youth Impact at GIKI for the Markhor 2026 Youth Leadership Conference & Fellowship Program.',
      'Led campus outreach, awareness campaigns, and student engagement initiatives.'
    ],
    tags: ['Leadership', 'Outreach', 'Student Engagement', 'Event Management']
  },
  {
    id: 'preply-tutor',
    role: 'Mathematics Tutor',
    organization: 'Preply · Part-time',
    period: 'May 2026 – Present · 3 mos',
    location: 'Pakistan · Remote',
    description: 'Empowering students to master mathematics through logical problem-solving and analytical thinking. Successfully tutored over 100 students, utilizing engineering background to simplify complex equations and connect mathematical theories to real-world applications.',
    bullets: [
      'Tutored 100+ students in Mathematics, Calculus, Discrete Mathematics, and Analytical Skills.',
      'Designed personalized, adaptable instruction connecting mathematical theories to real-world engineering applications.'
    ],
    tags: ['Discrete Mathematics', 'Calculus', 'Analytical Skills', 'Mentoring', 'Tutoring']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'adaptive-delivery-drone',
    title: 'AI-Based Adaptive Control of Autonomous Delivery Drones',
    tagline: 'Final-year project: payload-aware flight control, obstacle detection and navigation',
    status: 'In progress',
    team: 'Four-member team · Supervisor Dr. Husn-ul-Maab · GIKI',
    description:
      'An autonomous hexacopter designed to keep stable flight as its payload changes while detecting obstacles and planning safe paths. My part covers the embedded flight-control architecture (Pixhawk with an NVIDIA Jetson companion computer), PX4–ROS 2 integration over uXRCE-DDS, and a model reference adaptive controller (MRAC) to be compared against the baseline PID.',
    tags: ['PX4', 'ROS 2', 'Pixhawk', 'Jetson Orin Nano', 'Adaptive Control (MRAC)'],
    image: '/projects/drone-mrac-diagram.png',
    imageAlt: 'Model reference adaptive control loop: reference model, controller, hexacopter and adaptation law',
    imageTheme: 'light',
    featured: true,
  },
  {
    id: 'silicon-research-copilot',
    title: 'Silicon Research Copilot',
    tagline: 'RAG research assistant for RISC-V, EDA and accelerator papers',
    description:
      'Answers technical questions from a corpus of hardware research papers and cites the paper, section and page behind each answer. Built with from-scratch Transformers, hybrid retrieval and LoRA fine-tuning.',
    tags: ['PyTorch', 'RAG', 'FAISS', 'LoRA', 'Hugging Face'],
    githubUrl: 'https://github.com/rehmatali609/silicon-research-copilot',
    image: '/projects/silicon-copilot-architecture.png',
    imageAlt: 'Silicon Research Copilot pipeline: PDF ingestion, chunking, hybrid retrieval, language model and citation validation',
    imageTheme: 'light',
    featured: true,
  },
  {
    id: 'robot-shop-eks',
    title: 'Robot Shop on AWS EKS',
    tagline: 'Microservices e-commerce deployment on Kubernetes',
    description:
      "Deployed Stan's Robot Shop, an open-source polyglot microservices store, to Amazon EKS with Helm, ALB ingress through the AWS Load Balancer Controller, IAM OIDC service accounts and EBS-backed storage.",
    tags: ['AWS EKS', 'Kubernetes', 'Helm', 'eksctl', 'Docker'],
    githubUrl: 'https://github.com/rehmatali609/E-Commerce-Application-Using-AWS-EKS',
    image: '/projects/robot-shop-eks.svg',
    imageAlt: 'Deployment diagram: users reach an Application Load Balancer, the web service and seven microservices with their data stores inside an EKS cluster',
    featured: true,
  },
  {
    id: 'dsp-radar',
    title: 'DSP Radar Processing Framework',
    tagline: 'Adaptive clutter mitigation and CFAR target detection',
    description:
      'MATLAB DSP suite implementing LFM pulse generation, Chebyshev-windowed matched filtering (41 dB sidelobe suppression), MTI + LMS clutter cancellation, and CA/OS/GO-CFAR detection.',
    tags: ['MATLAB', 'Signal Processing', 'LFM Waveforms', 'Adaptive Filtering', 'CFAR'],
    featured: true,
  },
  {
    id: 'quantum-ai',
    title: 'Quantum-AI Hybrid Model',
    tagline: 'Superposition portfolio optimisation tool',
    description:
      'Combines QUBO quantum optimisation with NLP market-sentiment analysis for large-scale portfolio management, achieving a 50x processing speedup and 10% higher ROI across 10,000+ assets.',
    tags: ['QUBO', 'NLP', 'Python', 'Quantum Simulation', 'Financial Engineering'],
    award: '1st place, hackathon',
    featured: true,
  },
  {
    id: 'quicklearn',
    title: 'QuickLearn',
    tagline: 'AI lecture summariser and practice generator',
    description:
      'Full-stack application that transcribes lecture audio and video into structured study guides, key-term lists and practice quizzes, with PDF/DOCX export.',
    tags: ['React', 'TypeScript', 'Node.js', 'AssemblyAI', 'NLP'],
    award: 'Best UI/UX, hackathon',
    featured: true,
  },
  {
    id: 'kirayadar',
    title: 'Kirayadar',
    tagline: 'FinTech rental trust and transparency platform',
    description:
      'Built for the "Money Moves" hackathon to enforce ledger accountability and transparent dispute handling between landlords and tenants.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    award: '3rd place, Money Moves',
    featured: false,
  },
  {
    id: 'colorchat',
    title: 'ColorChat',
    tagline: 'Real-time concurrent messaging platform',
    description:
      'Grew from a multi-threaded TCP server with a custom length-prefixed JSON protocol into a full-stack platform with WebSockets, ORM persistence, read receipts and cross-machine deployment.',
    tags: ['Flask', 'Socket.IO', 'SQLAlchemy', 'PostgreSQL'],
    featured: false,
  },
  {
    id: 'giksphere',
    title: 'GIKSphere',
    tagline: 'Campus social and moderation platform',
    description:
      'Full-stack campus network with authenticated profiles, categorised discussion boards, direct messaging and an admin moderation panel, built on a 3NF database schema.',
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
  collaborators: 'ARES Group, GIKI × NESCOM',
  overview: 'A two-phase study of embedded software security and reliability at the binary level: first evaluating how faithfully existing analysis tools recover program structure, then applying formal methods to RISC-V firmware.',
  supervisors: 'Dr. Muhammad Irfan and Dr. Fahad Bin Muslim',
  period: 'Mar 2026 – present',
  focus: ['Binary analysis', 'Abstract interpretation', 'Formal verification', 'RISC-V firmware', 'SMT-based translation validation'],
  phases: [
    {
      phase: 'Phase 1: Empirical Tool & Vulnerability Evaluation',
      details: 'Comparative assessment of reverse-engineering and binary analysis frameworks (including OOAnalyzer and Ramblr) on compiled C++ codebases to measure recovery fidelity and identify security flaws.'
    },
    {
      phase: 'Phase 2: Formal Verification & Reliability Validation',
      details: 'Applying abstract interpretation methods and SMT-based translation validation to prove semantic equivalence and safety invariants in embedded systems.'
    }
  ],
  tags: ['Embedded Security', 'Systems Reliability', 'Binary Analysis', 'Formal Verification', 'RISC-V Architecture', 'SMT Solvers']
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
    subtitle: 'Merit-Based Academic Scholarship',
    highlight: false
  },
  {
    title: 'Fauji Foundation Scholarship',
    subtitle: 'Merit-Based Academic Scholarship',
    highlight: false
  }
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
    period: '2023 – present',
  },
];

export const SCHOLARSHIPS = [
  { title: 'DFT Scholarship', detail: 'Merit-based academic scholarship' },
  { title: 'Fauji Foundation Scholarship', detail: 'Merit-based academic scholarship' },
  { title: 'Intellectual Excellence Certificate', detail: 'GIK Institute, 2023–24' },
];
