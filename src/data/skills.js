import { 
  Layout, 
  Database, 
  Globe, 
  Terminal, 
  Cpu, 
  ShieldCheck 
} from 'lucide-react';

export const skillGroups = [
  {
    id: 1,
    title: "Frontend Development",
    icon: Layout,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
    skills: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"]
  },
  {
    id: 2,
    title: "Backend & Systems",
    icon: Database,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "Redis"]
  },
  {
    id: 3,
    title: "Cloud & DevOps",
    icon: Globe,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
    skills: ["AWS (EC2/S3)", "Docker", "Vercel", "CI/CD", "Nginx", "Firebase"]
  },
  {
    id: 4,
    title: "Core Engineering",
    icon: Terminal,
    color: "text-orange-400",
    bgColor: "bg-orange-400/10",
    skills: ["Data Structures", "REST APIs", "GraphQL", "Git", "Unit Testing", "System Design"]
  }
  ,
   {
    id: 5,
    title: "Programming Languages & SAP",
    icon: Cpu,
    color: "text-red-400",
    bgColor: "bg-red-400/10",
    skills: ["C", "C++", "Java", ".NET", "SAP ABAP"]
  }
];

export const softSkills = [
  "Agile Methodology",
  "Technical Writing",
  "Team Leadership",
  "Problem Solving"
];