export type PageView = 'home' | 'catalog';

export interface SubServiceItem {
  id: string;
  name: string;
  material: string;
  description: string;
  tag?: string;
  mediaSrc?: string;
  mediaType?: 'video' | 'image';
}

export interface MainServiceCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  iconName: 'shield' | 'home' | 'cog';
  mediaSrc?: string;
  mediaType?: 'video' | 'image';
  subServices: SubServiceItem[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  origin: string;
  projectType: string;
  quote: string;
  rating: number;
  photo: string;
}

export type CatalogCategory =
  | 'Semua'
  | 'Pagar Besi & SS'
  | 'Railing Tangga'
  | 'Kanopi'
  | 'Jasa Roll & Bubut';

export interface CatalogItem {
  id: string;
  title: string;
  category: Exclude<CatalogCategory, 'Semua'>;
  styleVariant: string;
  materialSpec: string;
  finishing: string;
  estimatedLeadTime: string;
  description: string;
  highlights: string[];
  videoSrc: string;
  posterSrc?: string;
}