/* ============================================================
   PORTFOLIO CONTENT  — single source of truth
   ============================================================ */

export const PROFILE = {
  name: "CHAITANYA YADAV",
  roles: [
    "Business Intelligence Analyst",
    "AI Engineer",
    "Data Analytics",
    "Power BI Developer",
    "Prompt Engineer",
  ],
  summary:
    "Business Intelligence Analyst with 2.6+ years of experience in data analytics, BI dashboard development, and AI-powered analytics solutions. Skilled in Power BI, SQL, Python, Tableau, and data visualization, with experience building interactive dashboards, analytics pipelines, and LLM-driven chatbot systems for government and enterprise use cases.",
  location: "Mumbai, India",
  photoPlaceholder: "Replace With Your Photo",
};

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/chaitanya-yadav6/",
  github: "https://github.com/cy2000yadav",
  email: "chaitanyayadav600@gmail.com",
  resume: "/resume.pdf",
  portfolio: "https://your-portfolio.com",
  youtube: "https://www.youtube.com/@CSInfostics",
};

export type Skill = {
  name: string;
  level: "Expert" | "Advanced" | "Proficient";
  group: "Data & BI" | "AI & ML" | "Cloud & Dev" | "Languages";
  desc: string;
};

export const SKILLS: Skill[] = [
  { name: "SQL", level: "Expert", group: "Languages", desc: "Complex queries, optimization, warehousing & analytical modeling." },
  { name: "Python", level: "Advanced", group: "Languages", desc: "Data pipelines, automation, pandas, analytics & ML tooling." },
  { name: "Power BI", level: "Expert", group: "Data & BI", desc: "DAX, data modeling & interactive enterprise dashboards." },
  { name: "Excel", level: "Expert", group: "Data & BI", desc: "Advanced formulas, pivot models & automated reporting." },
  { name: "Tableau", level: "Advanced", group: "Data & BI", desc: "Visual analytics & executive storytelling dashboards." },
  { name: "Qlik Sense", level: "Proficient", group: "Data & BI", desc: "Associative data modeling & self-service BI apps." },
  { name: "MySQL", level: "Advanced", group: "Data & BI", desc: "Relational design, indexing & query performance." },
  { name: "PostgreSQL", level: "Advanced", group: "Data & BI", desc: "Analytical pipelines & data warehouse backends." },
  { name: "Git", level: "Advanced", group: "Cloud & Dev", desc: "Version control & collaborative workflows." },
  { name: "AWS", level: "Proficient", group: "Cloud & Dev", desc: "Cloud compute, storage & deployment fundamentals." },
  { name: "GCP", level: "Advanced", group: "Cloud & Dev", desc: "Associate Cloud Engineer — compute, BigQuery & IAM." },
  { name: "Prompt Engineering", level: "Expert", group: "AI & ML", desc: "LLM orchestration, RAG design & structured prompting." },
  { name: "React", level: "Proficient", group: "Cloud & Dev", desc: "Component UIs & data-driven front-ends." },
  { name: "TypeScript", level: "Proficient", group: "Cloud & Dev", desc: "Typed, maintainable application code." },
  { name: "LangChain", level: "Advanced", group: "AI & ML", desc: "Chains, agents & retrieval pipelines for LLM apps." },
  { name: "MongoDB Atlas", level: "Advanced", group: "AI & ML", desc: "Vector search & document data for RAG systems." },
  { name: "Redis", level: "Proficient", group: "Cloud & Dev", desc: "Caching & low-latency memory for AI pipelines." },
  { name: "Ollama", level: "Advanced", group: "AI & ML", desc: "Local LLM serving & private inference." },
  { name: "Streamlit", level: "Advanced", group: "AI & ML", desc: "Rapid analytical & AI app interfaces." },
  { name: "Plotly", level: "Advanced", group: "Data & BI", desc: "Interactive scientific & business visualizations." },
  { name: "AI", level: "Advanced", group: "AI & ML", desc: "Applied AI for analytics & decision systems." },
  { name: "Machine Learning", level: "Proficient", group: "AI & ML", desc: "Predictive modeling & evaluation." },
  { name: "Data Visualization", level: "Expert", group: "Data & BI", desc: "Turning complex data into clear narratives." },
  { name: "ETL", level: "Advanced", group: "Data & BI", desc: "Extract-transform-load pipelines at scale." },
  { name: "BI Development", level: "Expert", group: "Data & BI", desc: "End-to-end business intelligence delivery." },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Jr Business Intelligence Developer",
    company: "Instalogic",
    period: "Sep 2025 – Present",
    location: "Chembur, Mumbai",
    points: [
      "Designed and implemented 11+ BI dashboards using Power BI, Tableau and Qlik Sense.",
      "Built analytics solutions for government and enterprise clients.",
      "Worked with large SQL datasets and automated reporting workflows.",
      "Delivered hiring analytics, vendor research and lead management systems.",
      "Developed a React + Figma based community platform.",
      "Built a multilingual healthcare chatbot using RAG, Gemma LLM, LangChain, MongoDB Atlas Vector Search, Redis, Sentence Transformers, PyMuPDF, Ollama and cloud GPU infrastructure.",
    ],
  },
  {
    role: "Spatial Data Specialist I",
    company: "HERE Technologies",
    period: "Mar 2024 – Aug 2025",
    location: "Airoli, Navi Mumbai",
    points: [
      "Spatial data analysis and geospatial validation.",
      "Worked with satellite imagery, LiDAR and video mapping.",
      "Excel reporting and rigorous data validation.",
      "Workflow optimization across mapping pipelines.",
    ],
  },
];

export const PROJECT = {
  title: "AI Powered Analytics Platform",
  subtitle: "End-to-End Data Pipeline",
  description:
    "A complete analytics platform turning raw Excel data into governed insights — from ingestion to a natural-language analytics chatbot.",
  features: [
    "Excel → PostgreSQL ingestion pipeline",
    "Tableau executive dashboards",
    "Groq LLM-powered chatbot",
    "Natural Language → SQL engine",
    "Interactive Plotly visualizations",
    "Automated business insights",
    "Streamlit application layer",
  ],
  stack: ["PostgreSQL", "Tableau", "Groq LLM", "NL→SQL", "Plotly", "Streamlit", "Python"],
  github: "https://github.com/your-handle/ai-analytics-platform",
  demo: "https://your-demo-link.com",
};

export type Cert = { name: string; issuer: string; tag?: string };

export const CERTS: Cert[] = [
  { name: "Microsoft PL-300", issuer: "Microsoft", tag: "Power BI Data Analyst" },
  { name: "Google Data Analytics", issuer: "Google", tag: "Professional Certificate" },
  { name: "Associate Cloud Engineer", issuer: "Google Cloud", tag: "Certified" },
  { name: "Cloud Arcade Facilitator", issuer: "Google Cloud", tag: "4x" },
  { name: "AWS Community Builder", issuer: "Amazon Web Services", tag: "2x" },
];

export const COMMUNITY = {
  role: "Founder",
  org: "CS Infosics",
  stats: [
    { label: "Community Members", value: 5000, suffix: "+" },
    { label: "YouTube Subscribers", value: 5000, suffix: "+" },
  ],
};

export type Edu = { degree: string; school: string; place: string; year: string };

export const EDUCATION: Edu[] = [
  {
    degree: "MSc Information Technology (Artificial Intelligence)",
    school: "SIES College of Commerce and Economics",
    place: "Mumbai",
    year: "2023",
  },
  {
    degree: "BSc Computer Science",
    school: "Pillai College",
    place: "Panvel",
    year: "2021",
  },
];

export const INTERESTS = ["Mentoring", "Networking", "Stock Market Analysis"];

export const NAV = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "project", label: "Work" },
  { id: "certs", label: "Certs" },
  { id: "contact", label: "Contact" },
];
