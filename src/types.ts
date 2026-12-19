export type PageRoute =
  | 'home'
  | 'about'
  | 'vision'
  | 'services'
  | 'web-dev'
  | 'education'
  | 'ai-innovation'
  | 'projects'
  | 'news'
  | 'contact';

export type ProjectCategory = 'Semua Proyek' | 'Website' | 'Edukasi' | 'AI & Data';

export interface ProjectItem {
  id: string;
  featured?: boolean;
  badge?: string;
  categoryLabel: string;
  filterCategory: Exclude<ProjectCategory, 'Semua Proyek'>;
  title: string;
  summary: string;
  meta: string;
  metrics?: { value: string; label: string }[];
  image: string;
  imageAlt: string;
  details: {
    client: string;
    year: string;
    highlights: string[];
    outcome: string;
  };
}

export type NewsCategory = 'Semua' | 'Edukasi' | 'Teknologi' | 'Kemitraan';

export interface NewsArticle {
  id: string;
  featured?: boolean;
  badge?: string;
  date: string;
  readTime?: string;
  categoryLabel: string;
  filterCategory: Exclude<NewsCategory, 'Semua'>;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  body: string[];
}
