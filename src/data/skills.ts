import { Skill } from '../types/Skill';

export const skills: Skill[] = [
  // Frontend
  { id: 1, name: "React", category: "frontend", level: 90 },
  { id: 2, name: "Next.js", category: "frontend", level: 85 },
  { id: 3, name: "TypeScript", category: "frontend", level: 85 },
  { id: 4, name: "TailwindCSS", category: "frontend", level: 90 },
  { id: 5, name: "HTML/CSS", category: "frontend", level: 95 },
  
  // Backend
  { id: 6, name: "Node.js", category: "backend", level: 85 },
  { id: 7, name: "Express", category: "backend", level: 85 },
  { id: 8, name: "Python", category: "backend", level: 75 },
  { id: 9, name: "Java", category: "backend", level: 70 },
  
  // Database
  { id: 10, name: "MongoDB", category: "database", level: 80 },
  { id: 11, name: "PostgreSQL", category: "database", level: 75 },
  { id: 12, name: "MySQL", category: "database", level: 80 },
  { id: 13, name: "Prisma", category: "database", level: 75 },
  
  // DevOps
  { id: 14, name: "Docker", category: "devops", level: 70 },
  { id: 15, name: "Git", category: "devops", level: 90 },
  { id: 16, name: "CI/CD", category: "devops", level: 65 },
  
  // Tools
  { id: 17, name: "VS Code", category: "tools", level: 90 },
  { id: 18, name: "Figma", category: "tools", level: 75 },
  { id: 19, name: "Postman", category: "tools", level: 85 },
  { id: 20, name: "Jest", category: "tools", level: 70 }
];

export const skillsByCategory = {
  frontend: skills.filter(s => s.category === 'frontend'),
  backend: skills.filter(s => s.category === 'backend'),
  database: skills.filter(s => s.category === 'database'),
  devops: skills.filter(s => s.category === 'devops'),
  tools: skills.filter(s => s.category === 'tools')
};