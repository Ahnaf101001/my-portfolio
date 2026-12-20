// All portfolio content lives here; App.jsx only renders it.

export const NAV_LINKS = ["About", "Experience", "Education", "Skills", "Projects", "Achievements", "Contact"];

export const PROFILE = {
  name: "Ahnaf Khan Sadaf",
  headline: "CSE Graduate | Full-Stack Developer | AI Automation & ML",
  location: "Gopalganj, Bangladesh",
  email: "ahnaf10100@gmail.com",
  phone: "+880 1725-315443",
  phoneHref: "tel:+8801725315443",
  linkedin: "https://www.linkedin.com/in/ahnafkhansadaf",
  github: "https://github.com/Ahnaf101001",
  photo: "/My_Pic.jpg",
};

export const TYPED_TITLES = PROFILE.headline.split(" | ");

export const STATS = [
  ["30+", "Projects Shipped", "#64ffda"],
  ["99.14%", "Thesis Test Accuracy", "#10b981"],
  ["ICPC", "Asia Dhaka Regional Participant", "#f59e0b"],
  ["Finalist", "bdapps Hackathon Regional Round", "#0ea5e9"],
];

export const EXPERIENCE = [
  {
    role: "Software Developer Intern",
    org: "Desh-IT BD",
    date: "Nov 2026 – Present",
    place: "Bangladesh",
    color: "#64ffda",
    products: [
      {
        name: "MarketingFlow AI",
        about: "Multi-tenant SaaS for Facebook/Instagram marketing and commerce automation",
        tech: ["TypeScript", "Next.js", "Node.js", "Prisma", "MySQL", "Docker Compose", "n8n", "Meta Graph API", "Ollama"],
        points: [
          "Built a TypeScript monorepo (Next.js web app, Node API, shared package) with a Prisma/MySQL data layer and Docker Compose setup.",
          "Integrated Meta via Facebook Login for Business, Messenger, and Webhooks.",
          "Wired self-hosted n8n AI workflows triggered via HMAC-signed webhooks and callbacks.",
          "Co-authored the 50-page consolidated SRS v4.0 enforcing open-source LLMs (Ollama/vLLM) first, with paid AI APIs gated behind Super Admin approval and cost monitoring.",
        ],
      },
      {
        name: "EduManage / AeroSchool",
        about: "School management system and guardian mobile app",
        tech: ["Next.js", "Node.js", "Express", "PostgreSQL", "JWT", "Docker", "Flutter"],
        points: [
          "Developed backend services for role permissions, fee and payment-gateway adapters, configurable grading, backups, and bilingual (i18n) UI.",
          "Audited the codebase against SRS v3.0, including approval and lock workflows for marks, results, and receipts.",
          "Authored feature, database, and workflow specifications for the AeroSchool Guardian Flutter app.",
        ],
      },
    ],
  },
  {
    role: "News Editor",
    org: "Bhorer Bani News",
    date: "Jan 2023 – Mar 2026",
    place: "Gopalganj, Bangladesh · Part-time / Family Business",
    color: "#f59e0b",
    points: ["Oversaw editorial operations, content management, publishing, and web presence for a regional online and print news platform."],
  },
  {
    role: "Networking & Communication Engineering Intern",
    org: "Fiber@Home Ltd.",
    date: "Jan 2025 – Feb 2025",
    place: "Bangladesh",
    color: "#0ea5e9",
    points: [
      "Assisted in fiber-optic network deployment and maintenance.",
      "Gained practical exposure to enterprise networking and telecommunication infrastructure.",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Sc. Engineering in Computer Science and Engineering",
  school: "Bangladesh Army University of Science and Technology (BAUST)",
  place: "Saidpur Cantonment, Nilphamari",
  date: "2022 – Jan 2026",
  thesis: "Dried Fish Classification Using Convolutional Neural Networks",
  result: "99.14% test accuracy",
  method: "using SE-Attention CNN",
  supervisor: "Dr. Engr. Mohammed Sowket Ali, Associate Professor, Dept. of CSE",
};

export const SKILLS = [
  { cat: "Languages", color: "#64ffda", items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "Dart", "C", "C++", "HTML5", "CSS3"] },
  { cat: "Frontend", color: "#38bdf8", items: ["React.js", "Next.js (App Router)", "Redux", "Tailwind CSS", "DaisyUI", "Vite", "Flutter"] },
  { cat: "Backend & Databases", color: "#a78bfa", items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Prisma ORM", "Webhooks", "MySQL", "PostgreSQL", "MongoDB", "SQLite / libSQL", "Firebase Firestore", "Firebase Auth"] },
  { cat: "AI & Automation", color: "#34d399", items: ["n8n Workflows", "Meta Graph API (Messenger, Webhooks, Facebook Login for Business)", "Ollama / Local LLMs", "TensorFlow", "Keras", "CNNs (SE-Attention, CBAM, Spatial, Self-Attention, Transfer Learning)"] },
  { cat: "DevOps & Tools", color: "#fbbf24", items: ["Docker", "Docker Compose", "Git", "GitHub", "ngrok", "Netlify", "Render", "Linux", "VS Code", "Claude Code", "Google Colab (GPU)"] },
];

// Order mirrors the LinkedIn Featured section, followed by Preorder Manager.
export const PROJECTS = [
  {
    title: "S.A.M.M.I.",
    sub: "Personal Desktop AI Assistant",
    date: "2026",
    banner: "/images/projects/sammi-banner.png",
    tech: ["Electron", "TypeScript", "Node.js", "Python", "Ollama (qwen2.5)", "PowerShell", "Android"],
    desc: "Local-first voice AI assistant for Windows featuring Offline, Hybrid, and Online LLM modes, English & Bangla voice interaction, screen/camera vision, 48 built-in PC control tools with human-in-the-loop approval, and an encrypted Android companion app — engineered to run at 74+ tokens/s on a 4 GB VRAM GPU with 421 automated tests.",
    color: "#22d3ee",
    ghLink: "https://github.com/Ahnaf101001/S.A.M.M.I.",
  },
  {
    title: "Dried Fish Classification Using CNNs",
    sub: "Undergraduate Thesis",
    date: "Jan 2026",
    banner: "/images/projects/dried-fish-cnn-banner.png",
    tech: ["Python", "TensorFlow", "Keras", "SE-Attention", "CBAM", "MobileNetV2", "VGG16"],
    desc: "Attention-enhanced CNN architecture (SE, CBAM, Spatial, Self-Attention) for automated seafood species identification achieving 99.14% test accuracy and 0.995 ROC-AUC on an 18,000-image, 20-class balanced dataset, outperforming MobileNetV2 (96.7%), VGG16 (94.4%), and InceptionV3 (88.7%).",
    color: "#34d399",
    ghLink: "https://github.com/Ahnaf101001/DRIED-FISH-CLASSIFICATION-USING-CONVOLUTIONAL-NEURAL-NETWORKS",
  },
  {
    title: "GameVerse",
    sub: "Full-Stack Gaming Platform",
    date: "2024 – 2026",
    banner: "/images/projects/gameverse-banner.png",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Firebase Auth", "Tailwind CSS"],
    desc: "End-to-end digital game store with Firebase authentication, game catalog, bKash payment integration, instant activation key delivery, order management, and admin dashboard (split deployment across Netlify and Render).",
    color: "#a78bfa",
    liveLink: "https://gameverse10100.netlify.app",
    ghLink: "https://github.com/Ahnaf101001/gameverse-client",
  },
  {
    title: "TaskMaster",
    sub: "Gamified Task & Workout Web App",
    date: "2024",
    banner: "/images/projects/taskmaster-banner.png",
    tech: ["React.js", "JavaScript (ES6+)", "CSS3"],
    desc: "Gamified workout and task management web application featuring drag-and-drop workflows, XP leveling, seasonal challenges, local persistence, and animated UI transitions.",
    color: "#2dd4bf",
    liveLink: "https://task-master-web-app.web.app",
    ghLink: "https://github.com/Ahnaf101001/task-master-web-app",
  },
  {
    title: "Gen Library",
    sub: "Full-Stack Library Management System",
    date: "2024",
    banner: "/images/projects/gen-library-banner.png",
    tech: ["React.js", "Node.js", "MongoDB", "Firebase Auth", "Tailwind CSS"],
    desc: "Full-stack library management system with book browsing, borrowing/return workflows, user dashboard, Firebase authentication, and admin inventory controls.",
    color: "#f58a1f",
    liveLink: "https://gen-library.web.app",
    ghLink: "https://github.com/Ahnaf101001/gen-library-client",
  },
  {
    title: "Preorder Manager",
    sub: "Technical Assessment",
    date: "Jun 2026",
    banner: "/images/projects/preorder-manager-banner.png",
    tech: ["Next.js", "TypeScript", "Prisma", "libSQL / SQLite"],
    desc: "Full-stack preorder management platform built with Next.js, Prisma ORM, and libSQL/SQLite.",
    color: "#818cf8",
    ghLink: "https://github.com/Ahnaf101001/preorder-manager--Xubitar-Full-Stack-Developer-Assessment-",
  },
];

export const ACHIEVEMENTS = [
  { title: "Development Head", org: "BAUST Computer Club", date: "2023 – 2026", color: "#64ffda", icon: "🚀" },
  { title: "Executive Member", org: "BAUST CSE Society", color: "#38bdf8", icon: "🤝" },
  { title: "Complete Web Development Course", org: "Programming Hero", date: "Jun 2024", id: "Credential ID: WEB9-1945", color: "#a78bfa", icon: "🎓" },
  { title: "ICPC Asia Dhaka Regional — Preliminary Round", org: "ICPC Foundation", date: "Sep 2022", id: "Team: BAUSTian__Ploceus_Benghalensis", color: "#0ea5e9", icon: "🏆" },
  { title: "bdapps National Hackathon 2022 — Regional Round Finalist", org: "Robi Axiata Limited", date: "2022", color: "#ef4444", icon: "⚡" },
  { title: "Intra-University Programming Contest — Certificate of Achievement", org: "CSE Society, BAUST", date: "Feb 2023", color: "#f59e0b", icon: "🥇" },
  { title: "Life Member", org: "Bangladesh Red Crescent Society", color: "#f87171", icon: "❤️" },
];
