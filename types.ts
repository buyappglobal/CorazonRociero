import type { ReactNode } from 'react';

export type Page = 'historia' | 'hermandades' | 'noticias' | 'comunidad' | 'enlaces';

export type Language = 'es' | 'en';

export type MultilingualString = {
  [key in Language]: string;
};

export interface Hermandad {
  id: number;
  name: MultilingualString;
  founded: number | string; 
  history: MultilingualString; 
  imageUrl: string;
  bannerImageUrl: string;
  associationFounded?: number | string; 
  fullHistory: MultilingualString;
  interestingFacts?: MultilingualString[];
}


export interface NewsArticle {
  id: number;
  title: MultilingualString;
  date: MultilingualString;
  summary: MultilingualString;
  content: MultilingualString;
  imageUrl: string;
}

export interface SocialPost {
  id: number;
  author: string;
  avatar: string;
  text: string;
  image?: string;
  likes: number;
  timestamp: string;
}

export interface Link {
    id: number;
    title: MultilingualString;
    description: MultilingualString;
    url: string;
    icon: ReactNode;
}
