export interface LocalizedString {
  en: string;
  id: string;
}

export interface Project {
  firestoreId?: string;
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  longDescription: LocalizedString;
  image: string;
  technologies: string[];
  link?: string;
}

export interface Writing {
  firestoreId?: string;
  id: number;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString;
  date: string;
  readTime: string;
  link?: string;
}

export interface OwnerData {
  name: string;
  role: LocalizedString;
  bio: LocalizedString;
  email: string;
  instagram: string;
  shop: string;
}