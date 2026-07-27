export const INITIAL_SERVICES = [
  {
    id: "serv-1",
    title: "Doctoral Dissertation & Thesis Writing",
    slug: "doctoral-dissertation",
    category: "Full Research",
    shortDesc: "End-to-end doctoral research development from IRB protocol formulation to empirical methodology and chapter drafting.",
    icon: "GraduationCap",
    ratePerWord: 0.18,
    turnaround: "5-14 Days",
    features: [
      "Rigorous Literature Matrix (PRISMA standard)",
      "Quantitative / Qualitative Methodology",
      "Statistical Analysis (R, Python, SPSS, STATA)",
      "Turnitin Similarity & AI Detection Reports",
      "Unlimited Defense Committee Revision Guarantee"
    ],
    popular: true
  },
  {
    id: "serv-2",
    title: "Systematic Literature Reviews & Meta-Analysis",
    slug: "systematic-review",
    category: "Literature Review",
    shortDesc: "Scoping reviews and quantitative meta-analyses following PRISMA 2020 guidelines with forest plots and bias analysis.",
    icon: "BookOpenCheck",
    ratePerWord: 0.15,
    turnaround: "3-7 Days",
    features: [
      "PubMed, Scopus & Web of Science search strings",
      "RoB 2 & ROBINS-I Risk of Bias Assessment",
      "Heterogeneity Testing ($I^2$) & Meta-regression",
      "Publication Quality Data Extraction Tables",
      "Journal-ready Manuscript Formats"
    ],
    popular: false
  },
  {
    id: "serv-3",
    title: "Empirical Data Analysis & Statistical Modeling",
    slug: "statistical-analysis",
    category: "Data Science",
    shortDesc: "Advanced biostatistics, econometric modeling, machine learning pipelines, and structural equation modeling (SEM).",
    icon: "BarChart3",
    ratePerWord: 0.20,
    turnaround: "2-5 Days",
    features: [
      "Clean R Script / Python Jupyter Notebooks",
      "Regression, ANOVA, SEM, & Survival Analysis",
      "High-Resolution Publication Graphs (ggplot2)",
      "Comprehensive APA Methodological Narrative",
      "Raw Data Anonymization & Security"
    ],
    popular: true
  },
  {
    id: "serv-4",
    title: "Peer-Review Journal Manuscript Drafting",
    slug: "journal-manuscript",
    category: "Publication",
    shortDesc: "Targeted paper preparation for high-impact Q1/Q2 indexed journals (Nature, IEEE, Elsevier, Springer, Taylor & Francis).",
    icon: "FileText",
    ratePerWord: 0.16,
    turnaround: "4-10 Days",
    features: [
      "Journal Scope & Impact Factor Optimization",
      "IMRaD Structural Alignment",
      "Reviewer Response & Resubmission Support",
      "LaTeX / Overleaf Source Code Formatting",
      "Sub-disciplinary Peer Reviewer Pre-Check"
    ],
    popular: false
  },
  {
    id: "serv-5",
    title: "Grant Proposals & Research Protocols",
    slug: "grant-proposals",
    category: "Grants",
    shortDesc: "Persuasive funding applications for NIH, NSF, Horizon Europe, and private foundation research grants.",
    icon: "Target",
    ratePerWord: 0.19,
    turnaround: "5-10 Days",
    features: [
      "Specific Aims & Innovation Narrative",
      "Methodological Feasibility Rationale",
      "Budget Justification & Milestone Timelines",
      "Preliminary Data Visualization Layouts",
      "Granting Body Rubric Alignment"
    ],
    popular: false
  },
  {
    id: "serv-6",
    title: "Academic Editing & Proofreading",
    slug: "academic-editing",
    category: "Editing",
    shortDesc: "Substantive native English academic editing, citation style formatting (APA, IEEE, Vancouver, Harvard, Chicago), and clarity enhancement.",
    icon: "Sparkles",
    ratePerWord: 0.08,
    turnaround: "24-48 Hours",
    features: [
      "Native PhD Subject Specialist Editors",
      "Deep Syntax & Scholarly Tone Refinement",
      "Exact Reference & In-text Citation Verification",
      "Track Changes Word Document & Clean Copy",
      "Plagiarism Reduction & AI Score Scrubbing"
    ],
    popular: false
  }
];

export const INITIAL_TESTIMONIALS = [
  {
    id: "test-1",
    author: "Dr. Eleanor Vance",
    role: "Postdoctoral Researcher in Computational Biology",
    institution: "Stanford University",
    rating: 5,
    text: "Axiom Research Labs transformed my raw RNA-seq analysis into a publication-ready manuscript. Their biostatisticians understood complex single-cell sequencing pipelines effortlessly.",
    field: "Biomedical & Life Sciences",
    verified: true,
    approved: true
  },
  {
    id: "test-2",
    author: "Marcus Thorne, PhD Candidate",
    role: "Department of Economics",
    institution: "London School of Economics",
    rating: 5,
    text: "The systematic literature review for my dissertation met every single PRISMA guideline. My defense committee commended the depth of meta-analytic synthesis.",
    field: "Economics & Finance",
    verified: true,
    approved: true
  },
  {
    id: "test-3",
    author: "Prof. Robert H. Chen",
    role: "Principal Investigator",
    institution: "MIT Department of Engineering",
    rating: 5,
    text: "We contracted Axiom for grant proposal formatting and LaTeX code generation for our IEEE journal submission. Flawless execution, fast turnaround, and complete confidentiality.",
    field: "Engineering & Computer Science",
    verified: true,
    approved: true
  },
  {
    id: "test-4",
    author: "Dr. Sarah Jenkins",
    role: "Associate Professor of Clinical Psychology",
    institution: "University of Melbourne",
    rating: 5,
    text: "Submitting to high-impact journals requires perfection. Axiom's peer-review response service helped us address reviewer comments with precision, leading to acceptance in Q1 journal.",
    field: "Psychology & Behavioral Sciences",
    verified: true,
    approved: true
  }
];

export const INITIAL_ORDERS = [
  {
    id: "AX-9842",
    clientName: "Dr. Julian Vance",
    email: "julian.vance@cambridge.ac.uk",
    discipline: "Biomedical Sciences",
    topic: "Systematic Review of CRISPR-Cas12 Diagnostics in Viral Pathogens",
    serviceId: "serv-2",
    serviceName: "Systematic Literature Reviews & Meta-Analysis",
    wordCount: 5000,
    academicLevel: "Post-Doc / Faculty",
    deadlineDays: 7,
    estimatedCost: 850,
    status: "In Progress",
    createdAt: "2026-07-25T14:30:00Z",
    notes: "Requires PRISMA 2020 flow diagram and PubMed/Scopus search string appendix."
  },
  {
    id: "AX-9841",
    clientName: "Sophia Martinez",
    email: "smartinez@columbia.edu",
    discipline: "Economics & Data Science",
    topic: "Econometric Panel Data Analysis of Renewable Energy Subsidies in EU",
    serviceId: "serv-3",
    serviceName: "Empirical Data Analysis & Statistical Modeling",
    wordCount: 3500,
    academicLevel: "Doctoral (PhD)",
    deadlineDays: 5,
    estimatedCost: 700,
    status: "Completed",
    createdAt: "2026-07-22T09:15:00Z",
    notes: "Provided raw Stata dataset. Needs fixed effects regression and robust standard error checks."
  },
  {
    id: "AX-9840",
    clientName: "Alexander Wright",
    email: "a.wright@ethz.ch",
    discipline: "Computer Science",
    topic: "Q1 IEEE Journal Draft on Transformer Efficiency in Low-Resource Edge Computing",
    serviceId: "serv-4",
    serviceName: "Peer-Review Journal Manuscript Drafting",
    wordCount: 6000,
    academicLevel: "Doctoral (PhD)",
    deadlineDays: 10,
    estimatedCost: 960,
    status: "Review",
    createdAt: "2026-07-20T11:45:00Z",
    notes: "Overleaf project link attached with initial bench experimental results."
  }
];

export const PRICING_TIERS = [
  {
    name: "Standard Academic",
    academicLevel: "Master's Degree",
    baseRate: 0.14,
    description: "Ideal for Master's theses, scoping reviews, and institutional research projects.",
    features: [
      "Native PhD Subject Expert Writer",
      "Standard Literature Coverage (30+ Sources)",
      "APA / IEEE / Chicago Citation Style",
      "Turnitin Plagiarism Certificate (<5%)",
      "2 Rounds of Revisions Included",
      "7-14 Days Turnaround"
    ],
    popular: false
  },
  {
    name: "Doctoral & Q1 Journal",
    academicLevel: "Doctoral (PhD)",
    baseRate: 0.18,
    description: "Designed for high-stakes PhD dissertations, grant applications, and Q1 journal submissions.",
    features: [
      "Senior Post-Doc / Professor Level Lead",
      "Exhaustive Systematic Search (100+ Sources)",
      "Empirical R / Python Code & Raw Data Export",
      "Zero-AI & Zero-Plagiarism Certification",
      "Unlimited Defense Revision Support",
      "Priority 3-5 Days Turnaround"
    ],
    badge: "Most Popular",
    popular: true
  },
  {
    name: "Executive & Fast-Track",
    academicLevel: "Post-Doc / Faculty",
    baseRate: 0.24,
    description: "Urgent turnaround and multi-disciplinary team allocation for high-impact grant deadlines.",
    features: [
      "Dual Specialist Co-Authors & Senior Biostatistician",
      "Express 24-72 Hour Delivery Available",
      "Interactive Data Visualizations & LaTeX Source",
      "Direct Consultation Call with Lead Researcher",
      "24/7 Dedicated Client Liaison",
      "Complimentary Journal Resubmission Support"
    ],
    popular: false
  }
];

export const FAQS = [
  {
    question: "Who writes and conducts the research for Axiom projects?",
    answer: "Every project is handled by verified subject-matter experts holding PhDs or Postdoctoral credentials from top research institutions. We match your specific discipline (e.g., Computational Genetics, Econometrics, Mechanical Engineering) with a dedicated researcher who actively publishes in peer-reviewed journals."
  },
  {
    question: "How do you ensure originality, methodology compliance, and zero AI content?",
    answer: "All research deliverables undergo rigorous multi-stage quality control. We provide official Turnitin Similarity Reports and AI-detection certificates with every order. Code and empirical analyses are delivered with full reproducability files (R scripts, Stata syntax, or Python notebooks)."
  },
  {
    question: "What is your revision and defense guarantee policy?",
    answer: "We offer an unlimited revision guarantee for 30 days after project delivery. If your academic committee or journal peer-reviewers request methodological adjustments or additional literature synthesis, your assigned researcher will make necessary revisions free of charge."
  },
  {
    question: "Is my personal data, research concept, and data confidential?",
    answer: "Confidentiality is paramount. All clients and projects are protected under strict non-disclosure agreements (NDAs). Datasets are stored on encrypted Supabase vaults with restricted access and deleted upon final project sign-off."
  },
  {
    question: "Can I connect my Supabase account to manage live database tables and user logins?",
    answer: "Yes! Axiom Research Labs is built natively on Supabase. Simply set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file. The application automatically detects Supabase and connects for authentication, database CRUD, and file storage."
  }
];
