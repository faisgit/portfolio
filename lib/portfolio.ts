export interface ProjectLink {
  label: string;
  href: string;
  kind: "play-store" | "github" | "live";
}

export interface ProjectItem {
  id: string;
  index?: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  summary: string;
  highlights: string[];
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
  /** Optional real screenshot path inside /public (e.g. "/projects/my-app.png") */
  image?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export const PROFILE = {
  name: "Faisal Ansari",
  initials: "FA",
  role: "Mobile & Full-Stack Developer",
  company: "ASAP NEXT Solutions",
  location: "Nagpur, India",
  availability: "Open to opportunities",
  email: "faisal.ansari.1824@gmail.com",
  headline: "Shipping fast mobile apps & the systems behind them.",
  bio: "I build cross-platform Flutter and React Native apps with native Kotlin bridges—paired with scalable Next.js, Express.js, and cloud backends that actually hold up in production.",
  socials: {
    github: "https://github.com/faisgit",
    linkedin: "https://linkedin.com/in/faisal-ansari-b69a21296",
    x: "https://twitter.com/FaisalA45138078",
    instagram: "https://instagram.com/fais_alansari17",
    playStore: "https://play.google.com/store/apps/details?id=com.faisalapps.convertix",
  },
} as const;

export const METRICS = [
  {
    value: "Feb 2025",
    label: "Building in production at ASAP NEXT",
  },
  {
    value: "3 Play Store",
    label: "Published: Convertix, Print ASAP & Manager",
  },
  {
    value: "Flutter + Kotlin",
    label: "Cross-platform & native bridges",
  },
  {
    value: "Full-Stack",
    label: "Next.js, Express.js & MongoDB",
  },
] as const;

/*
 * Add future projects by pasting a new object at the end of PROJECTS below.
 * Optional: drop a real screenshot in `public/projects/` and set `image: "/projects/your-file.png"`.
 *
 * Example:
 * {
 *   id: "my-new-app",
 *   title: "My New App",
 *   subtitle: "One-line pitch of what it does.",
 *   category: "Mobile App",
 *   year: "2027",
 *   status: "Live",
 *   summary: "Short overview of the problem, architecture, and outcome.",
 *   highlights: ["Key feature 1", "Key feature 2"],
 *   tags: ["Flutter", "Supabase"],
 *   links: [{ label: "GitHub Repo", href: "https://github.com/faisgit/...", kind: "github" }],
 *   // image: "/projects/my-new-app.png",
 * },
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "convertix",
    index: "01",
    title: "Convertix",
    subtitle: "Offline, privacy-first file conversion utility on Google Play.",
    category: "Shipped Mobile App",
    year: "2026",
    status: "Live on Google Play",
    summary:
      "Every conversion, merge, and archive happens strictly on-device with zero server uploads. Engineered with Feature-First MVVM, local Hive persistence, and automated Play Store releases.",
    highlights: [
      "Images to PDF, PDF to JPG (ZIP), and multi-file ZIP archiving fully offline",
      "Feature-First MVVM with constructor-injected repositories and GoRouter",
      "GitHub Actions + Fastlane CI/CD deploying signed AABs to Google Play",
    ],
    tags: ["Flutter", "Dart", "Provider", "GoRouter", "Hive", "Fastlane"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.faisalapps.convertix",
        kind: "play-store",
      },
      {
        label: "Source Code",
        href: "https://github.com/faisgit/convertix",
        kind: "github",
      },
    ],
    featured: true,
  },
  {
    id: "scroll-auto",
    index: "02",
    title: "Scroll Auto",
    subtitle: "Hands-free system-wide auto-scrolling powered by Kotlin & Flutter.",
    category: "Open Source · Native Android",
    year: "2026",
    status: "Open Source",
    summary:
      "Brings Sharp Aquos–style continuous scrolling to any Android device. Bridges a crisp Flutter control dashboard to a native Kotlin AccessibilityService and Quick Settings tile.",
    highlights: [
      "Double-press physical Volume Down key to toggle scrolling in any app",
      "Native MethodChannel bridge driving dynamic stroke duration & pace (0.5s–4.0s)",
      "Live AccessibilityService permission status & Quick Settings tile handler",
    ],
    tags: ["Flutter", "Kotlin", "AccessibilityService", "MethodChannel"],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/faisgit/Scroll-Auto",
        kind: "github",
      },
    ],
  },
  {
    id: "tody",
    index: "03",
    title: "Tody.app",
    subtitle: "Minimal daily task manager backed by Appwrite cloud sync.",
    category: "Mobile App",
    year: "2025",
    status: "Open Source",
    summary:
      "Designed around frictionless capture—create, update, complete, and review daily tasks from one clean screen without nested menus or cluttered workflows.",
    highlights: [
      "Appwrite authentication and cloud-synced personal task lists across sessions",
      "Lightweight Provider state layer tuned for instant optimistic updates",
      "Single-surface editing UX keeping everyday actions within thumb reach",
    ],
    tags: ["Flutter", "Appwrite", "Provider", "Dart"],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/faisgit/todo_app_flutter",
        kind: "github",
      },
    ],
  },
  {
    id: "print-asap",
    index: "04",
    title: "Print ASAP Ecosystem",
    subtitle: "End-to-end multi-app printing platform with 2 apps published on Google Play.",
    category: "Production Ecosystem",
    year: "2025 — Present",
    status: "2 Apps on Google Play",
    summary:
      "Built the entire Print ASAP ecosystem end-to-end—including two apps published on Google Play, an internal analytics app, and companion web platforms—migrating core flows from FlutterFlow & Firebase to a scalable Flutter, Express.js, and MongoDB stack.",
    highlights: [
      "Print ASAP: Shops Near Me & printasap.in — discover nearby print shops, compare prices, place orders, and see estimated completion time (in minutes) for pickup",
      "Print ASAP Manager — shop owners create products, manage pricing, and track incoming orders in real time",
      "Admin app & station.printasap.in — ecosystem analytics dashboard alongside station web tooling",
    ],
    tags: ["Flutter", "Express.js", "MongoDB", "BLoC / Cubit", "Provider", "Admin Analytics", "REST APIs"],
    links: [
      {
        label: "Print ASAP: Shops Near Me",
        href: "https://play.google.com/store/apps/details?id=com.mycompany.printasap&hl=en_IN",
        kind: "play-store",
      },
      {
        label: "Print ASAP Manager",
        href: "https://play.google.com/store/apps/details?id=com.printasapmanager&hl=en_IN",
        kind: "play-store",
      },
      {
        label: "printasap.in",
        href: "https://printasap.in",
        kind: "live",
      },
      {
        label: "station.printasap.in",
        href: "https://station.printasap.in",
        kind: "live",
      },
    ],
    featured: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "asap-next-solutions",
    role: "Mobile App Developer",
    company: "ASAP NEXT SOLUTIONS",
    location: "Nagpur, India",
    period: "Feb 2025 — Present",
    current: true,
    summary:
      "Architected and built the entire Print ASAP multi-app ecosystem—customer ordering, shop-owner management, internal analytics, and web platforms.",
    highlights: [
      "Built and published both Print ASAP: Shops Near Me and Print ASAP Manager on Google Play, alongside the Admin analytics app, printasap.in, and station.printasap.in.",
      "Migrated the platform from FlutterFlow and Firebase to a scalable Flutter, Express.js, and MongoDB architecture.",
      "Implemented maintainable state management patterns using Provider, BLoC, and Cubit with REST API integrations across core order flows.",
    ],
    stack: ["Flutter", "Dart", "Express.js", "MongoDB", "BLoC / Cubit", "Provider", "Firebase", "REST APIs"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Mobile & Native",
    description: "Cross-platform product UI paired with native Android integrations.",
    skills: ["Flutter", "Dart", "React Native", "Kotlin", "BLoC / Cubit", "Provider", "GoRouter", "FlutterFlow"],
  },
  {
    title: "Web & Frontend",
    description: "Responsive dashboards, landing pages, and internal admin tooling.",
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5"],
  },
  {
    title: "Backend & Data",
    description: "APIs, real-time BaaS platforms, and local-first storage engines.",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "Firebase", "Supabase", "Appwrite", "Hive"],
  },
  {
    title: "Delivery & Cloud",
    description: "Automated builds, Play Store releases, and reliable deployments.",
    skills: ["Git", "GitHub Actions", "Fastlane", "AWS", "Vercel", "REST APIs"],
  },
];
