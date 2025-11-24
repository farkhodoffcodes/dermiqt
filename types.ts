export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  tag: string;
}

export interface Article {
  id: number;
  title: string;
  category: string;
  image: string;
}

export enum SkinType {
  OILY = 'Oily',
  DRY = 'Dry',
  COMBINATION = 'Combination',
  SENSITIVE = 'Sensitive',
  NORMAL = 'Normal'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}