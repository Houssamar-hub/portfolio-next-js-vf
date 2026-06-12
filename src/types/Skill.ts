export interface Skill {
  id: number;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'tools';
  level: number; // 1-100
  icon?: string;
}