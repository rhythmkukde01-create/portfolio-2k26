
import { Project, SkillGroup, Experience } from './types';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend Architecture",
    skills: ["React.js", "Next.js", "Redux", "Material-UI", "Tailwind CSS", "TypeScript"]
  },
  {
    category: "Data Visualization",
    skills: ["Mermaid.js", "Chart.js", "Recharts", "D3.js"]
  },
  {
    category: "Backend & Storage",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL"]
  },
  {
    category: "Security & Cloud",
    skills: ["JWT", "AWS Cognito", "AWS S3", "CodeCommit"]
  },
  {
    category: "Languages",
    skills: ["JavaScript (ES6+)", "Java", "C++"]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Legacy Code Analysis Tool",
    description: "A sophisticated platform designed to visualize complex legacy architectures into digestible diagrams.",
    tags: ["React.js", "Next.js", "GraphQL", "Mermaid.js"],
    features: [
      "Dynamic Mermaid.js integration for real-time visualization",
      "Automated code pattern recognition",
      "Interactive dependency mapping",
      "High-performance GraphQL data fetching"
    ]
  },
  {
    title: "US Compliance SaaS Platform",
    description: "Enterprise-grade compliance management system featuring robust security and comprehensive data reporting.",
    tags: ["TypeScript", "RBAC", "Node.js", "Node.js", "Material-UI"],
    features: [
      "Role-Based Access Control (RBAC) implementation",
      "Real-time analytical dashboards using Chart.js",
      "Secure PDF report generation via jsPDF",
      "Complex API integrations for regulatory data"
    ]
  },
  {
    title: "Workforce Recruitment Platform",
    description: "Multilingual recruitment portal with high-performance SSR and intricate job application workflows.",
    tags: ["SSR", "Next.js", "GraphQL", "Node.js"],
    features: [
      "Server-Side Rendering (SSR) for optimal SEO and performance",
      "Multi-tenant job board architecture",
      "Real-time notification system",
      "Localized UI support for global reach"
    ]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    company: "bluCursor Infotech",
    role: "Junior/Associate Software Developer",
    period: "Feb 2024 – Present",
    location: "Indore, India",
    achievements: [
      "Architected scalable frontend solutions using the MERN stack for diverse client projects.",
      "Optimized data flow using Redux and integrated third-party libraries for rich data visualization.",
      "Collaborated on critical AWS infrastructure tasks involving S3 and Cognito.",
      "Spearheaded UI/UX refinements ensuring accessibility and modern aesthetics across all deliveries."
    ]
  }
];
