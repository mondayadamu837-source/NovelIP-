export type AppTheme = 'dark' | 'light' | 'sepia';

export interface ColorSwatch {
  name: string;
  variable: string;
  hex: string;
  description: string;
}

export interface ButtonConfig {
  variant: 'primary' | 'secondary' | 'gold' | 'outline' | 'ghost' | 'danger';
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  rounded: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  loading?: boolean;
  disabled?: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  type: 'success' | 'error' | 'info' | 'warning' | 'gold';
}

export interface NovelCardMock {
  title: string;
  author: string;
  category: string;
  rating: number;
  wordCount: string;
  chapters: number;
  views: string;
  synopsis: string;
  coverImage: string;
  tags: string[];
  tier: 'Legendary' | 'Epic' | 'Rare' | 'Common';
}
