export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  tags: string[];
  image: string;
  link: string;
  github: string;
  features: string[];
  role: string;
  technologies: { name: string; icon?: string }[];
}
