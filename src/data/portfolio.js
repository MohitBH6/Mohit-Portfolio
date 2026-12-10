export const PROFILE = {
  name: 'Mohit Kumar',
  initials: 'MK',
  role: 'Full-Stack & AI Systems Engineer',
  headline: 'Building full-stack & LLM-powered apps end to end.',
  subheadline:
    'Final-year B.E. Computer Science & Engineering student (2027 batch) at UIET, Panjab University. Hands-on with React, Flask, PostgreSQL, RAG pipelines, LLM guardrails, and deterministic LLM testing.',
  location: 'Chandigarh, India',
  email: 'mohitpegowal293@gmail.com',
  phone: '+91-8368787189',
  // Optional: Paste a free Web3Forms access key (https://web3forms.com) or set VITE_WEB3FORMS_KEY in Vercel.
  // If left empty, the contact form submits via FormSubmit.co directly to your email.
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  availability: 'Seeking Software Engineer / SDE Roles (2027 Batch)',
  links: {
    github: 'https://github.com/MohitBH6',
    leetcode: 'https://leetcode.com/u/mohitpegowal',
  },
  metrics: [
    { label: 'Live Deployments', value: '3', detail: 'Vercel, Render & Streamlit' },
    { label: 'Shipped Projects', value: '4', detail: 'Full-Stack, RAG & NLP' },
    { label: 'DSA Problems', value: '200+', detail: 'LeetCode & GeeksforGeeks' },
    { label: 'LeetCode Streak', value: '100d', detail: '50-Day & 100-Day Badges' },
  ],
};

export const PROJECTS = [
  {
    id: 'healthverse',
    title: 'HealthVerse',
    subtitle: 'AI-Powered Health Coach (Team of 3)',
    category: ['Full-Stack', 'LLM & RAG', 'Security & Testing'],
    status: 'Live Demo',
    featured: true,
    summary:
      'Full-stack health coach that transforms lab reports and meal photos into personalised, explainable guidance using OCR, FAISS RAG retrieval, dual-layer safety guardrails, and AES-256-GCM encryption.',
    stack: ['Python', 'PostgreSQL', 'React.js', 'Tailwind CSS', 'FAISS', 'LLM APIs', 'OCR', 'pytest'],
    highlights: [
      'Implemented RAG retrieval with FAISS and OCR-based lab report parsing; built an impact engine linking lab changes to logged habits with a 90-day NumPy trend projection.',
      'Designed a guardrail layer that intercepts emergencies and unsafe medical advice on both LLM input and output.',
      'Architected a layered backend with JWT authentication, strict per-user data isolation, and AES-256-GCM encryption of health data at rest.',
      'Wrote an end-to-end pytest suite using a fake LLM, making tests deterministic and independent of any API key.',
    ],
    architecture: {
      pipeline: [
        { step: 'Ingest', detail: 'Lab PDF/Image OCR + Meal Photo Capture' },
        { step: 'Guardrail (In)', detail: 'Emergency & unsafe prompt interception' },
        { step: 'RAG + Impact', detail: 'FAISS vector context + 90-day NumPy trend model' },
        { step: 'Guardrail (Out)', detail: 'Clinical safety filter + AES-256-GCM storage' },
      ],
      metrics: [
        { k: 'Encryption', v: 'AES-256-GCM' },
        { k: 'Projection', v: '90-Day NumPy' },
        { k: 'Test Suite', v: 'Deterministic Fake LLM' },
      ],
    },
    links: {
      github: 'https://github.com/MohitBH6/Healthverse',
      demo: 'https://healthverse-teal.vercel.app/login',
      note: 'Live deployment on Vercel',
    },
    accent: 'emerald',
  },
  {
    id: 'spendsmart',
    title: 'SpendSmart',
    subtitle: 'Personal Finance & Anomaly Platform',
    category: ['Full-Stack', 'Data'],
    status: 'Live Demo',
    featured: true,
    summary:
      'Deployed full-stack personal finance platform for expense tracking, budgeting, and spending analytics with PostgreSQL integrity constraints and Z-score anomaly detection.',
    stack: ['Python', 'Flask', 'React.js', 'PostgreSQL', 'Pandas', 'NumPy', 'JWT', 'Vercel', 'Render'],
    highlights: [
      'Built and deployed on Vercel & Render for end-to-end expense tracking, budgeting, and spending analytics.',
      'Designed Flask REST APIs for JWT authentication, expenses, budgets, and analytics while enforcing data integrity via PostgreSQL constraints.',
      'Implemented Z-score statistical anomaly detection with Pandas and NumPy to automatically flag unusual spending spikes.',
    ],
    architecture: {
      pipeline: [
        { step: 'Client', detail: 'React.js dashboard deployed on Vercel' },
        { step: 'Auth & API', detail: 'Flask REST APIs + JWT token validation' },
        { step: 'Integrity', detail: 'PostgreSQL relational schemas & constraints' },
        { step: 'Analytics', detail: 'Pandas/NumPy Z-score outlier detection' },
      ],
      metrics: [
        { k: 'Hosting', v: 'Vercel + Render' },
        { k: 'Anomaly Model', v: 'Z-Score (NumPy)' },
        { k: 'Storage', v: 'PostgreSQL' },
      ],
    },
    links: {
      github: 'https://github.com/MohitBH6',
      demo: 'https://spendsmart-swart.vercel.app/dashboard',
      note: 'Live deployment on Vercel & Render',
    },
    accent: 'amber',
  },
  {
    id: 'rag-qa',
    title: 'RAG Document Q&A System',
    subtitle: 'Semantic PDF Search & Cited Answers',
    category: ['LLM & RAG'],
    status: 'Live Demo',
    featured: false,
    summary:
      'Dual-interface (Streamlit & CLI) Retrieval-Augmented Generation application that ingests PDFs, indexes chunks in ChromaDB, and answers questions with grounded source citations.',
    stack: ['Python', 'LangChain', 'HuggingFace', 'ChromaDB', 'Groq API', 'Streamlit'],
    highlights: [
      'Built and deployed a Q&A app for uploaded PDFs that answers questions and cites exact supporting source passages.',
      'Supports both an interactive Streamlit web UI and a command-line interface.',
      'Implemented document chunking, HuggingFace embeddings, and semantic vector search with LangChain and ChromaDB, powered by the Groq API.',
    ],
    architecture: {
      pipeline: [
        { step: 'Parse & Chunk', detail: 'PDF loader + overlapping text splitter' },
        { step: 'Embed', detail: 'HuggingFace dense vector representations' },
        { step: 'Retrieve', detail: 'ChromaDB top-k semantic similarity search' },
        { step: 'Synthesize', detail: 'Groq LLM inference with passage citations' },
      ],
      metrics: [
        { k: 'Vector DB', v: 'ChromaDB' },
        { k: 'Inference', v: 'Groq API' },
        { k: 'Interfaces', v: 'Streamlit + CLI' },
      ],
    },
    links: {
      github: 'https://github.com/MohitBH6',
      demo: 'https://rag-document-app-b6fenjajw39rayswwqvrgu.streamlit.app/',
      note: 'Live deployment on Streamlit',
    },
    accent: 'cyan',
  },
  {
    id: 'resume-analyzer',
    title: 'AI-Powered Resume Analyzer',
    subtitle: 'ATS Scoring & Skill Gap Engine',
    category: ['Full-Stack', 'LLM & RAG'],
    status: 'Open Source',
    featured: false,
    summary:
      'React and Flask web app that parses PDF resumes via pdfplumber and evaluates them against target job descriptions to compute an ATS score and surface skill gaps.',
    stack: ['Python', 'Flask', 'React.js', 'NLP', 'pdfplumber'],
    highlights: [
      'Built a React and Flask application that accurately extracts structured text from uploaded PDF resumes using pdfplumber.',
      'Implemented NLP keyword matching to calculate an ATS compatibility score against any job description.',
      'Identifies matched vs. missing skills and generates actionable resume improvement suggestions.',
    ],
    architecture: {
      pipeline: [
        { step: 'Extract', detail: 'pdfplumber text extraction from PDF' },
        { step: 'Preprocess', detail: 'NLP tokenization & keyword normalization' },
        { step: 'Score', detail: 'JD vs. Resume overlap & ATS score engine' },
        { step: 'Advise', detail: 'Matched/missing skill breakdown UI' },
      ],
      metrics: [
        { k: 'Parser', v: 'pdfplumber' },
        { k: 'Matching', v: 'NLP Keyword Engine' },
        { k: 'API', v: 'Flask + React' },
      ],
    },
    links: {
      github: 'https://github.com/MohitBH6',
      demo: null,
      note: 'Update with exact Resume Analyzer GitHub URL in src/data/portfolio.js',
    },
    accent: 'violet',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    items: ['C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    category: 'Backend & Databases',
    items: ['Flask', 'REST APIs', 'JWT Authentication', 'PostgreSQL'],
  },
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'LLM & AI',
    items: [
      'LLM APIs (Groq)',
      'RAG',
      'LangChain',
      'Prompt Engineering',
      'Guardrails',
      'HuggingFace Embeddings',
      'FAISS',
      'ChromaDB',
      'NLP',
      'OCR',
    ],
  },
  {
    category: 'Data & Testing',
    items: ['Pandas', 'NumPy', 'pytest'],
  },
  {
    category: 'Tools & Deployment',
    items: ['Git', 'GitHub', 'Vercel', 'Render', 'Streamlit'],
  },
  {
    category: 'Core CS',
    items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

// Maps skill keywords to project IDs so clicking a skill highlights matching projects
export const SKILL_PROJECT_MAP = {
  Python: ['healthverse', 'spendsmart', 'rag-qa', 'resume-analyzer'],
  JavaScript: ['healthverse', 'spendsmart', 'resume-analyzer'],
  SQL: ['healthverse', 'spendsmart'],
  Flask: ['spendsmart', 'resume-analyzer'],
  'REST APIs': ['healthverse', 'spendsmart', 'resume-analyzer'],
  'JWT Authentication': ['healthverse', 'spendsmart'],
  PostgreSQL: ['healthverse', 'spendsmart'],
  'React.js': ['healthverse', 'spendsmart', 'resume-analyzer'],
  'Tailwind CSS': ['healthverse'],
  'LLM APIs (Groq)': ['rag-qa', 'healthverse'],
  RAG: ['healthverse', 'rag-qa'],
  LangChain: ['rag-qa'],
  Guardrails: ['healthverse'],
  'HuggingFace Embeddings': ['rag-qa'],
  FAISS: ['healthverse'],
  ChromaDB: ['rag-qa'],
  NLP: ['resume-analyzer', 'rag-qa'],
  OCR: ['healthverse'],
  Pandas: ['spendsmart'],
  NumPy: ['spendsmart', 'healthverse'],
  pytest: ['healthverse'],
  Vercel: ['spendsmart'],
  Render: ['spendsmart'],
  Streamlit: ['rag-qa'],
};

export const EDUCATION = {
  degree: 'B.E. in Computer Science & Engineering',
  institution: 'University Institute of Engineering and Technology (UIET), Panjab University',
  location: 'Chandigarh, India',
  period: '2023 – 2027',
};

export const ACHIEVEMENTS = [
  {
    title: '200+ DSA Problems Solved',
    subtitle: 'LeetCode & GeeksforGeeks',
    description:
      'Consistent algorithmic problem solving across data structures, dynamic programming, graphs, and trees. Earned both LeetCode 50-Day and 100-Day consistency badges.',
    badge: '100-Day Badge',
    link: 'https://leetcode.com/u/mohitpegowal',
  },
  {
    title: 'Smart India Hackathon (SIH)',
    subtitle: 'National Hackathon Participant',
    description:
      'Collaborated under strict time constraints to engineer practical software prototypes addressing real-world problem statements.',
    badge: 'SIH Participant',
    link: null,
  },
  {
    title: 'Adobe India Hackathon',
    subtitle: 'Hackathon Participant',
    description:
      'Built and pitched rapid full-stack/AI product concepts focusing on user experience, system architecture, and execution speed.',
    badge: 'Adobe Hackathon',
    link: null,
  },
];
