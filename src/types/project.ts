export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  overview: string;
  problem: string;
  category: string;
  role: string;
  company: string;
  status?: string;
  technologies: string[];
  responsibilities: string[];
  features: string[];
  challenges?: { title: string; solution: string }[];
  metrics?: { value: string; label: string }[];
  architecture?: { label: string; detail: string }[];
  confidentialityNotice?: string;
}
