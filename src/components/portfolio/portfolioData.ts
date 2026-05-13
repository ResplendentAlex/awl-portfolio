import {
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Hammer,
  Swords,
} from "lucide-react";

export type ViewMode = "interactive" | "minimalist";
export type PortfolioSectionId = "about" | "skills" | "projects" | "experience";

export type PortfolioSection = {
  id: PortfolioSectionId;
  label: string;
  dungeonLabel: string;
  title: string;
  kicker: string;
  description: string;
  highlights: string[];
  entries?: PortfolioEntry[];
};

export type PortfolioEntry = {
  name: string;
  meta: string;
  summary: string;
  tags: string[];
  bullets: string[];
};

export const profile = {
  name: "Alexander William Lim",
  title: "Computer Science Student at University of Indonesia & Teaching Assistant at Fasilkom UI",
  location: "Jakarta, Indonesia",
  links: [
    { label: "GitHub", href: "https://github.com/ResplendentAlex" },
    { label: "LinkedIn", href: "https://linkedin.com/in/alexander-william-lim" },
    { label: "Email", href: "mailto:alexanderwl295@gmail.com" },
  ],
};

export const heroRoles = [
  "Software Engineer",
  "Game Developer",
  "Full-Stack Developer",
];

export const sections: PortfolioSection[] = [
  {
    id: "about",
    label: "About",
    dungeonLabel: "Archive",
    title: "Computer science student, teaching assistant, and web application builder.",
    kicker: "About Me",
    description:
      "Computer Science undergraduate at the University of Indonesia with a strong passion for software engineering and game development. Driven by a commitment to continuous learning and personal growth, with a focus on gaining skills that support long-term success. Adaptable in diverse environments and skilled at fostering meaningful connections with others.",
    highlights: [],
  },
  {
    id: "skills",
    label: "Skills",
    dungeonLabel: "Armory",
    title: "A practical toolkit for full-stack development and team delivery.",
    kicker: "Skills",
    description:
      "My CV-backed toolkit spans programming languages, web frameworks, databases, cloud and deployment tools, design collaboration, and cross-functional teamwork.",
    highlights: [
      "Tech Stack: Python, Java, JavaScript, TypeScript, HTML, CSS, SQL, Rust, Golang, Flutter, Django, Next.js, Tailwind CSS, React, Spring Boot, Git, PostgreSQL, Supabase, Figma, Postman, Kubernetes, AWS.",
      "Soft Skills: teamwork, team coordination, communication, and fast learning.",
      "Languages: Bahasa Indonesia, English, and Chinese.",
    ],
  },
  {
    id: "projects",
    label: "Projects",
    dungeonLabel: "Quest Log",
    title: "Web applications built with clear roles, real teams, and maintainable systems.",
    kicker: "Projects",
    description:
      "My project work centers on practical web applications, from faculty administration to marketplace-style services and local discovery platforms.",
    highlights: [],
    entries: [
      {
        name: "SiNgawas",
        meta: "React, Vite, Django | 2026-Present",
        summary:
          "A revamped HR management platform for Fasilkom UI faculty administration.",
        tags: ["Scrum Master", "Developer", "Team of 8"],
        bullets: [
          "Helped modernize the Computer Science University of Indonesia faculty administration workflow.",
          "Served as both scrum master and developer, coordinating team progress while contributing implementation work.",
          "Worked with React, Vite, and Django to support a maintainable, administration-focused platform.",
        ],
      },
      {
        name: "Papikos",
        meta: "Spring Boot, Next.js | 2025",
        summary:
          "A boarding house management web app with marketplace-style functionality.",
        tags: ["Backend Architecture", "SOLID", "Team of 5"],
        bullets: [
          "Built core marketplace and management flows for boarding house discovery and administration.",
          "Helped keep the codebase maintainable by following SOLID principles and rigorous development standards.",
          "Focused on backend efficiency and clean architecture while collaborating in a five-person team.",
        ],
      },
      {
        name: "Taste of Bandung",
        meta: "Django, JavaScript | 2024",
        summary:
          "A culinary discovery platform connecting users with authentic local dining.",
        tags: ["Recommendations", "Filtering", "Reviews", "Team of 5"],
        bullets: [
          "Developed a local dining discovery experience with personalized recommendations.",
          "Implemented advanced filtering and community-driven reviews to help users compare options.",
          "Delivered the application through an intuitive interface with a five-person Fasilkom UI team.",
        ],
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    dungeonLabel: "Guild Hall",
    title: "Organization leadership and teaching support at Fasilkom UI.",
    kicker: "Experience & Organization",
    description:
      "My CV highlights organization work in COMPFEST's Indie Game Ignite and teaching assistant work at Fasilkom UI, both centered on coordination, documentation, and helping technical work run smoothly.",
    highlights: [],
    entries: [
      {
        name: "COMPFEST | Indie Game Ignite",
        meta: "Apr 2024-Oct 2025",
        summary:
          "Organization role focused on competition quality, coordination, and operational clarity.",
        tags: ["Rulebooks", "Judges & Mentors", "Documentation"],
        bullets: [
          "Spearheaded comprehensive rulebooks and standardized scoring rubrics for multiple competitions.",
          "Curated and coordinated industry professionals, judges, mentors, and keynote speakers.",
          "Maintained communication channels between stakeholders to keep information flow and project alignment clear.",
          "Implemented feedback loops and documented operational challenges for future organizational improvement.",
        ],
      },
      {
        name: "Fasilkom UI | Teaching Assistant",
        meta: "Jan 2025-Present",
        summary:
          "Teaching assistant for Platform Based Development and Advanced Programming.",
        tags: ["Course Support", "Assignments", "Tutorials"],
        bullets: [
          "Selected as a teaching assistant for multiple computer science courses.",
          "Designed and prepared assignments and tutorials for students.",
          "Supported student learning through structured technical materials and course preparation.",
        ],
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Software Engineering",
    icon: Code2,
    items: ["React", "Next.js", "Django", "Spring Boot", "Tailwind CSS"],
  },
  {
    title: "Programming Languages",
    icon: BrainCircuit,
    items: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "SQL",
      "Rust",
      "Golang",
      "Flutter",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Swords,
    items: [
      "Git",
      "PostgreSQL",
      "Supabase",
      "Figma",
      "Postman",
      "Kubernetes",
      "AWS",
    ],
  },
  {
    title: "Communication",
    icon: BookOpen,
    items: ["Teamwork", "Team Coordination", "Communication", "Fast Learner"],
  },
];

export const navIcons = {
  about: GraduationCap,
  skills: Hammer,
  projects: BriefcaseBusiness,
  experience: BookOpen,
};

export const getSection = (id: PortfolioSectionId) =>
  sections.find((section) => section.id === id);
