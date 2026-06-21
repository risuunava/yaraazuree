export interface LocalizedString {
  en: string;
  id: string;
}

export interface Project {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  longDescription: LocalizedString;
  image: string;
  technologies: string[];
  link?: string;
}

export interface Writing {
  id: number;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString;
  date: string;
  readTime: string;
  link?: string;
}