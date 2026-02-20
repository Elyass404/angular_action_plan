export interface Book{
  id: number; 
  title: string;
  author: string;
  available: boolean;
  category: string;
  publishedYear: number;
  isbn?: string;
  rating?: number;

}