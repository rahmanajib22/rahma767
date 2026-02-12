export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  client?: string;
  year?: string;
  role?: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  stack: string[];
  gallery: string[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number;
}