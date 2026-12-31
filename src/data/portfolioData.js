import projectforgeImg from "../assets/projectforge.png";
import nexusImg from "../assets/nexus.png";
import capsuleImg from "../assets/capsule.png";

export const PROFILE = {
  name: "C Bhuvaneshvar Reddy",
  shortName: "Bhuvaneshvar",
  role: "Backend Engineer, AI Integration",
  pitch:
    "Building scalable backend architectures, distributed workflows, real-time systems, and practical AI integrations.",
  location: "Bengaluru, India",
  email: "bhuvaneshvar.r.c@gmail.com",
  phone: "+91-7483870319",
  resumePath: "/C_Bhuvaneshvar_Reddy.pdf",
  availability: "Open to SDE Intern & SDE-1 Roles",
  graduation: "May 2027",
  cgpa: "9.04",
  university: "Cambridge Institute of Technology, Bengaluru",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home", mobileLabel: "Home" },
  { id: "about", label: "About", mobileLabel: "About" },
  { id: "projects", label: "Projects", mobileLabel: "Projects" },
  { id: "skills", label: "Skills", mobileLabel: "Skills" },
  { id: "education", label: "Education", mobileLabel: "Edu" },
  { id: "profiles", label: "Profiles", mobileLabel: "Profiles" },
  { id: "contact", label: "Contact", mobileLabel: "Contact" },
];

export const ABOUT_FACTS = [
  { label: "Degree", value: "B.E. Computer Science" },
  { label: "Institution", value: "Cambridge Institute of Technology" },
  { label: "Graduating", value: "May 2027 · CGPA 9.04" },
  { label: "Target Roles", value: "SDE Intern / SDE-1" },
];

export const PROJECTS = [
  {
    id: "projectforge",
    title: "ProjectForge",
    subtitle: "Real-Time Collaboration Platform · Team Project",
    liveDomain: "project-forge-inky.vercel.app",
    image: projectforgeImg,
    problem:
      "Developer teams needed a single workspace to discover compatible projects by skill, form teams without join race conditions, and coordinate tasks and chat in real time.",
    decision:
      "Implemented MongoDB multi-document transactions for race-safe team formation, an overlap-coefficient MongoDB aggregation pipeline for skill matching, and room-validated Socket.io chat.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT"],
    githubUrl: "https://github.com/BHuvaneshvar933/ProjectForge",
    liveUrl: "https://project-forge-inky.vercel.app/",
  },
  {
    id: "nexusflow",
    title: "NexusFlow",
    subtitle: "Self-Hosted Workflow Automation Engine",
    liveDomain: "nexus-flow-psi.vercel.app",
    image: nexusImg,
    problem:
      "Teams automating multi-step workflows need reliable asynchronous execution, dynamic runtime data mapping, and safe execution of user-defined conditional logic across isolated workspaces.",
    decision:
      "Built a BullMQ + Redis distributed worker queue with retry logic, a recursive runtime variable interpolation engine, Node.js vm sandboxing for user scripts, and workspace-isolated RBAC.",
    tags: ["TypeScript", "Node.js", "PostgreSQL", "Redis", "BullMQ", "Socket.io"],
    githubUrl: "https://github.com/BHuvaneshvar933/NexusFlow",
    liveUrl: "https://nexus-flow-psi.vercel.app/",
  },
  {
    id: "capsule",
    title: "Capsule",
    subtitle: "Offline-First AI Productivity PWA",
    liveDomain: "capsulehq.tech",
    image: capsuleImg,
    problem:
      "Productivity and interview preparation apps often fail offline and lack semantic search across personal notes, tasks, and career documents.",
    decision:
      "Engineered Workbox cache-first service workers synced with IndexedDB via localforage, a Groq + ChromaDB RAG pipeline for semantic retrieval, OpenAI/Gemini integrations, and VAPID Web Push.",
    tags: ["React", "Vite", "Tailwind CSS", "Spring Boot", "MongoDB", "ChromaDB", "Groq"],
    githubUrl: "https://github.com/BHuvaneshvar933/Capsule",
    liveUrl: "https://capsulehq.tech/",
  },
];

export const SKILL_CATEGORIES = [
  "All",
  "Languages",
  "Backend",
  "Frontend",
  "Databases",
  "AI",
  "Tools",
];

export const SKILLS = [
  // Languages
  { name: "JavaScript", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "Java", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "SQL", category: "Languages" },

  // Backend
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "Spring Boot", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "RESTful APIs", category: "Backend" },
  { name: "Socket.io", category: "Backend" },
  { name: "JWT Auth", category: "Backend" },
  { name: "MongoDB Transactions", category: "Backend" },
  { name: "Redis", category: "Backend" },
  { name: "BullMQ", category: "Backend" },

  // Frontend
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "PWA", category: "Frontend" },
  { name: "Service Workers", category: "Frontend" },

  // Databases
  { name: "MongoDB", category: "Databases" },
  { name: "PostgreSQL", category: "Databases" },
  { name: "MySQL", category: "Databases" },
  { name: "Vector DBs", category: "Databases" },

  // AI
  { name: "OpenAI API", category: "AI" },
  { name: "Google Gemini", category: "AI" },
  { name: "Groq", category: "AI" },
  { name: "ChromaDB", category: "AI" },
  { name: "RAG Pipelines", category: "AI" },
  { name: "Prompt Engineering", category: "AI" },

  // Tools
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "Docker", category: "Tools" },
  { name: "Postman", category: "Tools" },
  { name: "Oracle Cloud", category: "Tools" },
  { name: "Linux", category: "Tools" },
  { name: "Vercel", category: "Tools" },
  { name: "Render", category: "Tools" },
];

export const EDUCATION = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institution: "Cambridge Institute of Technology",
    location: "Bengaluru, Karnataka",
    period: "2023 – 2027 (Graduating May 2027)",
    score: "CGPA: 9.04",
    highlight: "CIT Merit Award: 9.2/10 (1st Sem) and 9.7/10 (2nd Sem)",
  },
  {
    degree: "Pre-University (PCMC)",
    institution: "Sri Chaitanya PU and CBSE College",
    location: "Bengaluru, Karnataka",
    period: "2021 – 2023",
    score: "Physics, Mathematics, Chemistry, Computer Science",
  },
];

export const EXPERIENCE = {
  role: "Programmer",
  org: "Ad Astra Club — CiTech",
  location: "Bengaluru, India",
  period: "2024 – 2025",
  summary:
    "Developed frontend features using React and JavaScript for event management and registration web applications serving 200+ college event attendees in a 4–5 developer team.",
};

export const CERTIFICATIONS = [
  {
    title: "Data Structures & Algorithms using Python",
    issuer: "NPTEL",
    tag: "Core CS",
  },
  {
    title: "The Joy of Computing using Python",
    issuer: "NPTEL",
    tag: "Programming",
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    tag: "Frontend",
  },
  {
    title: "JavaScript",
    issuer: "Udemy",
    tag: "Language",
  },
];

export const SOCIAL_PROFILES = [
  {
    id: "github",
    name: "GitHub",
    handle: "@BHuvaneshvar933",
    caption: "Repositories, backend systems & open-source builds",
    url: "https://github.com/BHuvaneshvar933",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "c-bhuvaneshvar-reddy",
    caption: "Engineering background, updates & direct connect",
    url: "https://www.linkedin.com/in/c-bhuvaneshvar-reddy-01b985279/",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "@c_Bhuvaneshvar_Reddy",
    caption: "Data structures, algorithms & problem-solving practice",
    url: "https://leetcode.com/u/c_Bhuvaneshvar_Reddy/",
  },
];
