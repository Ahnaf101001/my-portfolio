// All portfolio content lives here; App.jsx only renders it.
// In `points` and `highlights`, **text** is rendered bold.

export const NAV_LINKS = ["About", "Experience", "Projects", "Skills", "Achievements", "Contact"];

export const PROFILE = {
  name: "Ahnaf Khan Sadaf",
  badge: "Open to Work • Full-Stack, AI Automation & Software Engineering Roles (Remote, Hybrid & On-Site)",
  location: "Gopalganj, Bangladesh",
  email: "ahnaf10100@gmail.com",
  phone: "+880 1725-315443",
  phoneHref: "tel:+8801725315443",
  linkedin: "https://www.linkedin.com/in/ahnafkhansadaf",
  github: "https://github.com/Ahnaf101001",
  photo: "/My_Pic.jpg",
  cv: "/Ahnaf_Khan_Sadaf_CV.pdf",
  resume: "/Ahnaf_Khan_Sadaf_Resume.pdf",
};

export const METRICS = [
  { value: "99.14%", label: "Accuracy", detail: "SE-Attention CNN thesis on an 18,000-image dataset", color: "#34d399" },
  { value: "49 AI Tools", label: "74–78 tok/s", detail: "S.A.M.M.I. local-first voice & vision AI on a 4 GB GPU", color: "#22d3ee" },
  { value: "Multi-Tenant SaaS", label: "In production", detail: "TypeScript, RBAC, webhooks & n8n", color: "#a78bfa" },
  { value: "30+ Projects", label: "Shipped", detail: "ICPC Dhaka Regional participant & bdapps National Hackathon regional finalist", color: "#fbbf24" },
];

export const EXPERIENCE = [
  {
    role: "Software Developer Intern",
    org: "Desh-IT BD",
    date: "Nov 2026 – Present",
    place: "Bangladesh",
    color: "#64ffda",
    tech: ["TypeScript", "Next.js", "Node.js", "Express", "Prisma ORM", "MySQL", "PostgreSQL", "JWT", "Docker Compose", "n8n", "Meta Graph API", "Ollama", "Flutter"],
    points: [
      "Engineered features for **production, multi-tenant SaaS platforms** inside a TypeScript monorepo (Next.js web app, Node.js API, shared packages) backed by Prisma ORM, MySQL, and PostgreSQL.",
      "Integrated third-party platform APIs including **Meta Graph API** (Facebook Login for Business, Messenger, Webhooks) covering OAuth account linking and real-time webhook event handling.",
      "Built **event-driven workflow automations** on self-hosted n8n triggered via HMAC-signed webhooks with verified callbacks and local LLM inference (Ollama).",
      "Developed secure backend modules for **role-based access control (RBAC)**, payment-gateway adapters, configurable business rules, automated backups, and bilingual (i18n) interfaces.",
      "**Containerized local development environments** with Docker Compose, managed schema migrations, authored software requirements specifications (SRS), conducted requirement gap audits, and wrote technical specifications for a cross-platform Flutter companion app.",
    ],
  },
  {
    role: "Networking & Communication Engineering Intern",
    org: "Fiber@Home Ltd.",
    date: "Jan 2025 – Feb 2025",
    place: "Bangladesh",
    color: "#38bdf8",
    tech: ["Fiber-Optic Networks", "Enterprise Networking", "Telecom Infrastructure"],
    points: [
      "Assisted in **fiber-optic network deployment and maintenance**.",
      "Gained practical exposure to **enterprise networking and telecommunication infrastructure**.",
    ],
  },
  {
    role: "News Editor (Part-time)",
    org: "Bhorer Bani News",
    date: "Jan 2023 – Mar 2026",
    place: "Gopalganj, Bangladesh · Family Business",
    color: "#fbbf24",
    tech: ["Content Management", "Team Coordination", "Digital Publishing"],
    points: [
      "Ran **editorial operations, publishing, and web presence** for a regional online and print news platform.",
      "**Coordinated journalists and contributors** for accurate, on-time publishing.",
    ],
  },
];

export const EDUCATION = {
  role: "B.Sc. Engineering in Computer Science and Engineering",
  org: "Bangladesh Army University of Science and Technology (BAUST)",
  date: "2022 – Jan 2026",
  place: "Saidpur Cantonment, Nilphamari",
  color: "#a78bfa",
  tech: ["Python", "TensorFlow", "Keras", "SE-Attention", "Transfer Learning"],
  points: [
    "Thesis: Dried Fish Classification Using Convolutional Neural Networks — **99.14% test accuracy** using SE-Attention CNN.",
    "Supervised by **Dr. Engr. Mohammed Sowket Ali**, Associate Professor, Dept. of CSE.",
  ],
};

export const PROJECT_FILTERS = ["All", "AI & ML", "Full-Stack Platforms", "Web Apps"];

// Ordered by engineering depth and recruiter impact (#1 first).
// Claims here are checked against each project's source; keep them that way.
export const PROJECTS = [
  {
    title: "S.A.M.M.I. (Sophisticated Adaptive Multimodal Machine Intelligence)",
    sub: "Local-First Voice AI Assistant for Windows",
    date: "2026",
    rank: "Flagship · Local-First AI",
    cats: ["AI & ML"],
    banner: "/images/projects/sammi-banner.png",
    tech: ["Electron", "TypeScript", "Node.js", "Python", "Ollama", "PowerShell", "Android"],
    desc: "S.A.M.M.I. (Sophisticated Adaptive Multimodal Machine Intelligence) is a local-first voice AI assistant for Windows with Offline, Hybrid, and Online modes, English, বাংলা & Banglish voice, screen and camera vision, 49 built-in PC automation tools behind a human-in-the-loop approval gate, and an encrypted Android companion app.",
    highlights: [
      "**Five LLM providers, one interface:** Ollama, llama.cpp, OpenAI, Gemini, and Anthropic, routed by Offline / Hybrid / Online mode.",
      "**74–78 tokens/s on a 4 GB RTX 3050 Ti:** a 3B model runs fully on the GPU (37/37 layers, about 2.3 GB VRAM); a service orchestrator starts only what each mode needs and frees GPU memory between models.",
      "**Tier-2 approval gate:** every destructive tool call waits for an explicit yes or no.",
      "**Thermal & RAM watchdogs with hysteresis:** the model is unloaded when the GPU runs hot or RAM runs short, and only reloads once readings stay safely below the limit.",
      "**468 passing unit tests**, local Whisper speech-to-text and Kokoro text-to-speech, a Windows installer, and an Android companion app (v1.4.1) over an encrypted connection.",
    ],
    color: "#22d3ee",
    liveLink: "https://sammiwebapp.netlify.app/",
    ghLink: "https://github.com/Ahnaf101001/S.A.M.M.I.",
  },
  {
    title: "Dried Fish Classification Using CNNs",
    sub: "Undergraduate Thesis",
    date: "Jan 2026",
    rank: "Deep Learning Research",
    cats: ["AI & ML"],
    banner: "/images/projects/dried-fish-cnn-banner.png",
    tech: ["Python", "TensorFlow", "Keras", "SE-Attention", "CBAM", "MobileNetV2", "VGG16"],
    desc: "Attention-enhanced CNN study (SE, CBAM, Spatial, Self-Attention) for automated seafood species identification, reaching 99.14% test accuracy on an 18,000-image, 20-class dataset and outperforming MobileNetV2 (96.7%), VGG16 (94.4%), and InceptionV3 (88.7%).",
    highlights: [
      "**Best model:** CNN with Squeeze-and-Excitation attention trained on balanced augmentation, at 99.14% test accuracy.",
      "**Data strategy mattered:** moving from imbalanced to balanced augmentation raised the best result from 95.55% to 99.14%.",
      "**Attention compared head to head:** SE, CBAM, Spatial, and Self-Attention on 128×128×3 inputs.",
      "**Transfer-learning comparison:** MobileNetV2, VGG16, InceptionV3, and ResNet50.",
      "**Evaluated beyond accuracy** with confusion matrices and ROC-AUC, where the baseline CNN scored highest at 0.995.",
    ],
    color: "#34d399",
    ghLink: "https://github.com/Ahnaf101001/DRIED-FISH-CLASSIFICATION-USING-CONVOLUTIONAL-NEURAL-NETWORKS",
  },
  {
    title: "GameVerse",
    sub: "Full-Stack Digital Game Storefront",
    date: "2024 – 2026",
    rank: "E-Commerce & Payments",
    cats: ["Full-Stack Platforms"],
    banner: "/images/projects/gameverse-banner.png",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Firebase Auth", "Tailwind CSS"],
    desc: "Full-stack digital game store with Firebase email, Google, and GitHub sign-in, a game catalog and deals page, cart and order tracking, bKash / Nagad checkout by transaction ID, and an admin dashboard for managing games.",
    highlights: [
      "**REST API on Express and MongoDB** covering games, orders, purchase history, and admin accounts.",
      "**Checkout flow:** customers pay by bKash or Nagad and submit the transaction ID with the order.",
      "**Firebase Auth** with email, Google, and GitHub sign-in, and separate private and admin routes.",
      "**Admin tools** to add, update, and remove games from the store.",
      "**Split deployment:** React client on Netlify, API on Render.",
    ],
    color: "#a78bfa",
    liveLink: "https://gameverse10100.netlify.app/",
    ghLink: "https://github.com/Ahnaf101001/gameverse-client",
  },
  {
    title: "Gen Library",
    sub: "Full-Stack Library Management Platform",
    date: "2024 – 2026",
    rank: "Full-Stack CRUD & Circulation",
    cats: ["Full-Stack Platforms"],
    banner: "/images/projects/gen-library-banner.png",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Firebase Auth", "Tailwind CSS"],
    desc: "Full-stack library platform to browse the catalog by category, see how many copies of each book are available, borrow and return books, and add or update titles, with Firebase authentication and an Express API.",
    highlights: [
      "**REST API on Express and MongoDB** for the book catalog, categories, and borrowing records.",
      "**Authenticated requests:** the client sends the user's Firebase ID token as a Bearer token on protected API calls.",
      "**Copy availability** shown on every book card, with top-rated titles surfaced on the home page.",
      "**Borrow and return workflow** with a personal borrowed-books page per signed-in user.",
      "**Split deployment:** React client on Netlify, API on Render.",
    ],
    color: "#f59e42",
    liveLink: "https://genlibrary.netlify.app/",
    ghLink: "https://github.com/Ahnaf101001/gen-library-client",
  },
  {
    title: "Preorder Manager",
    sub: "Full-Stack Preorder Dashboard",
    date: "Jun 2026",
    rank: "Production Next.js Dashboard",
    cats: ["Full-Stack Platforms", "Web Apps"],
    banner: "/images/projects/preorder-manager-banner.png",
    tech: ["Next.js", "TypeScript", "@libsql/client", "SQLite", "Tailwind CSS"],
    desc: "Full-stack preorder dashboard with live KPI cards, campaign scheduling, status filtering, search, and inline management: toggle, edit, and delete preorders without leaving the table. First built on deadline for a hiring assessment.",
    highlights: [
      "**Live KPI dashboard** fed by a dedicated stats endpoint: total, live, scheduled, and inactive campaigns, plus products covered.",
      "**Campaign lifecycle:** each preorder is derived as Live, Scheduled, or Ended from its start and end window, with matching filter tabs.",
      "**Availability rules:** preorders open regardless of stock or only once inventory runs out.",
      "**Next.js App Router** REST route handlers with server-side filtering, sorting, and pagination, plus allow-listed sort fields and parameterised SQL.",
      "**Inline management:** status toggles, edit, and delete with confirmation and toast feedback, in light and dark themes.",
    ],
    color: "#a5b4fc",
    liveLink: "https://preordermanager.netlify.app/",
    ghLink: "https://github.com/Ahnaf101001/preorder-manager--Xubitar-Full-Stack-Developer-Assessment-",
  },
  {
    title: "TaskMaster",
    sub: "Gamified Workout & Task Web App",
    date: "2024 – 2026",
    rank: "Gamified UX",
    cats: ["Web Apps"],
    banner: "/images/projects/taskmaster-banner.png",
    tech: ["React.js", "Firebase", "Tailwind CSS", "JavaScript"],
    desc: "Gamified workout and task tracker: pick exercises by type and difficulty, finish them to earn XP and level up, and follow progress on a personal dashboard. Includes fitness events, a shop, and Firebase sign-in.",
    highlights: [
      "**XP and leveling engine:** each finished workout awards XP, with a new level every 1,000 XP.",
      "**Progress dashboard** with a level bar and a Recharts graph of XP by exercise duration.",
      "**Firebase Auth** with email verification, Google, and GitHub sign-in guarding private routes.",
      "**Local persistence:** workouts, level, and XP are kept in the browser between visits.",
      "**React Router data loaders** drive the workouts, events, and shop pages.",
    ],
    color: "#2dd4bf",
    liveLink: "https://task-master-web-app.web.app/",
    ghLink: "https://github.com/Ahnaf101001/task-master-web-app",
  },
];

export const SKILLS = [
  { cat: "Languages", color: "#64ffda", items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "Dart", "C", "C++"] },
  { cat: "Frontend", color: "#38bdf8", items: ["React.js", "Next.js (App Router)", "Redux", "Tailwind CSS", "DaisyUI", "HTML5", "CSS3", "Vite", "Flutter (Dart)", "Electron", "Android"] },
  { cat: "Backend & Databases", color: "#a78bfa", items: ["Node.js", "Express.js", "REST API Design", "JWT Authentication", "Prisma ORM", "Webhooks", "HMAC Signing", "MySQL", "PostgreSQL", "MongoDB", "SQLite / libSQL", "Firebase Firestore & Auth"] },
  { cat: "AI & Automation", color: "#34d399", items: ["n8n", "Meta Graph API", "Ollama / Local LLMs", "TensorFlow", "Keras", "CNNs", "Attention Mechanisms", "Transfer Learning"] },
  { cat: "DevOps & Tools", color: "#fbbf24", items: ["Docker", "Docker Compose", "Git", "GitHub", "Linux", "ngrok", "Netlify", "Render", "VS Code", "Claude Code", "Google Colab", "Requirements Analysis (SRS)", "Agile"] },
];

export const LEADERSHIP = [
  { title: "Development Head", org: "BAUST Computer Club", note: "2023 – 2026 · Led technical initiatives, organised programming contests, and mentored junior developers", color: "#64ffda", icon: "🚀" },
  { title: "Executive Member", org: "BAUST CSE Society", color: "#38bdf8", icon: "🤝" },
  { title: "Life Member", org: "Bangladesh Red Crescent Society", color: "#f87171", icon: "❤️" },
];

export const CERTIFICATIONS = [
  { title: "Complete Web Development Course", org: "Programming Hero", note: "Jun 2024 · Credential ID: WEB9-1945", color: "#a78bfa", icon: "🎓" },
  { title: "ICPC Asia Dhaka Regional — Preliminary Round", org: "ICPC Foundation", note: "Sep 2022 · Team: BAUSTian__Ploceus_Benghalensis", color: "#38bdf8", icon: "🏆" },
  { title: "bdapps National Hackathon 2022 — Regional Round Finalist", org: "Robi Axiata Limited", note: "2022", color: "#f87171", icon: "⚡" },
  { title: "Intra-University Programming Contest — Certificate of Achievement", org: "CSE Society, BAUST", note: "Feb 2023", color: "#fbbf24", icon: "🥇" },
];
