import { Category } from './category.model';

export interface Product {
  id: number;
  unique_id: string;
  name: string;
  image_url?: string;
  price: number;
  category: Category;
}
