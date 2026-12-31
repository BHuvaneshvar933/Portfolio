import projectforgeImg from "../assets/projectforge.png";
import nexusImg from "../assets/nexus.png";
import capsuleImg from "../assets/capsule.png";
import voxImg from "../assets/vox.png";
import eventImg from "../assets/event.png";
import recipesauceImg from "../assets/recipesauce.webp";
import gymImg from "../assets/gym.png";
import homePageImg from "../assets/home_page.webp";
import vrealityImg from "../assets/vreality.webp";
import xoImg from "../assets/xo.jpeg";
import coffeeImg from "../assets/coffee.png";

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
  cgpa: "9.01",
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
  { label: "Graduating", value: "May 2027 · CGPA 9.01" },
  { label: "Target Roles", value: "SDE Intern / SDE-1" },
];

export const PROJECT_CATEGORIES = ["All", "Web", "App"];

export const PROJECTS = [
  {
    id: "projectforge",
    title: "ProjectForge",
    subtitle: "Real-Time Collaboration Platform · Team Project",
    category: "Web",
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
    category: "Web",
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
    category: "Web",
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
  {
    id: "voxbridge",
    title: "VoxBridge",
    subtitle: "Distributed AI Video Translation & Subtitle Platform",
    category: "Web",
    liveDomain: "github.com/BHuvaneshvar933/VoxLine",
    image: voxImg,
    problem:
      "Video localization pipelines require decoupling heavy FFmpeg media extraction, AI transcription/translation, and subtitle rendering without dropping jobs or re-running transcription on edits.",
    decision:
      "Engineered a 6-stage Kafka (KRaft) pipeline in Spring Boot with the Transactional Outbox pattern, idempotent consumers, a deterministic Java SubtitleEngine (.srt/.vtt), streaming S3/OCI storage, and live SSE progress.",
    tags: ["Java 17", "Spring Boot", "Kafka", "PostgreSQL", "FFmpeg", "Groq", "React"],
    githubUrl: "https://github.com/BHuvaneshvar933/VoxLine",
  },
  {
    id: "event-management",
    title: "Event Management System",
    subtitle: "Event Registration & QR Check-in",
    category: "Web",
    liveDomain: "event-management-dusky.vercel.app",
    image: eventImg,
    summary:
      "Complete event registration platform with QR check-in and admin analytics.",
    tags: ["React", "Tailwind CSS", "MongoDB"],
    githubUrl: "https://github.com/BHuvaneshvar933/Event-Management",
    liveUrl: "https://event-management-dusky.vercel.app",
  },
  {
    id: "recipe-sauce",
    title: "RecipeSauce",
    subtitle: "Dynamic Recipe Search Engine",
    category: "Web",
    liveDomain: "recipe-sauce.vercel.app",
    image: recipesauceImg,
    summary:
      "Dynamic recipe search engine fetching culinary instructions via REST API.",
    tags: ["React", "REST API", "Tailwind CSS"],
    githubUrl: "https://github.com/BHuvaneshvar933/RecipeSauce",
    liveUrl: "https://recipe-sauce.vercel.app",
  },
  {
    id: "ecommerce-website",
    title: "E-commerce Hub",
    subtitle: "Full-Stack Store Platform",
    category: "Web",
    liveDomain: "gymstore3.vercel.app",
    image: gymImg,
    summary:
      "Storefront platform with cart logic and product catalog management.",
    tags: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/BHuvaneshvar933/gymstore3",
    liveUrl: "https://gymstore3.vercel.app/",
  },
  {
    id: "photography-portfolio",
    title: "Creative Portfolio",
    subtitle: "Visual Showcase Site",
    category: "Web",
    liveDomain: "photography-portfolio-ebon-seven.vercel.app",
    image: homePageImg,
    summary:
      "Minimalist showcase built for high-resolution visual storytelling.",
    tags: ["HTML", "JavaScript", "GSAP"],
    githubUrl: "https://github.com/BHuvaneshvar933/Photography_portfolio",
    liveUrl: "https://photography-portfolio-ebon-seven.vercel.app",
  },
  {
    id: "vr-landing-page",
    title: "VR Product Showcase",
    subtitle: "Interactive Product Landing Page",
    category: "Web",
    liveDomain: "v-reality-azure.vercel.app",
    image: vrealityImg,
    summary:
      "Interactive landing page highlighting virtual reality hardware.",
    tags: ["React", "Framer Motion"],
    githubUrl: "https://github.com/BHuvaneshvar933/vreality",
    liveUrl: "https://v-reality-azure.vercel.app",
  },
  {
    id: "tic-tac-toe-android",
    title: "Tic-Tac-Toe Native",
    subtitle: "Native Android App",
    category: "App",
    liveDomain: "github.com/BHuvaneshvar933/tic-tac-toe-kotlin",
    image: xoImg,
    summary:
      "Classic strategy game built natively for Android with Kotlin.",
    tags: ["Kotlin", "Android SDK", "XML"],
    githubUrl: "https://github.com/BHuvaneshvar933/tic-tac-toe-kotlin",
  },
  {
    id: "coffee-shop-app",
    title: "Coffee Shop Experience",
    subtitle: "Android Ordering App",
    category: "App",
    liveDomain: "github.com/BHuvaneshvar933/coffee_shop_app_kotlin",
    image: coffeeImg,
    summary:
      "Food ordering mobile app with Firebase integration and cart logic.",
    tags: ["Kotlin", "Firebase", "Jetpack"],
    githubUrl: "https://github.com/BHuvaneshvar933/coffee_shop_app_kotlin",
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
    score: "CGPA: 9.01",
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
