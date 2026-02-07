export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  tags: string[];
}

export interface ResourceFile {
  id: string;
  name: string;
  type: 'pdf' | 'zip' | 'img' | 'code';
  size: string;
  uploadedAt: string;
  category: string;
}

export interface Algorithm {
  id: string;
  name: string;
  language: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  code: string;
  description: string;
}

export type ViewState = 'dashboard' | 'blog' | 'resources' | 'algorithms';

export interface AIResponse {
  text: string;
  loading: boolean;
  error?: string;
}
