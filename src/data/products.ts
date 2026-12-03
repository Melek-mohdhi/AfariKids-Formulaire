import type { Product } from '../types';
import productsJson from './products.json';

export interface ProductWithCategory extends Product {
  category: string;
}

export const PRODUCTS: Product[] = productsJson.map((item, index) => ({
  id: `product-${index}`,
  value: item['Produit'],
  label: item['Produit'],
  price: typeof item['Prix actuel (TND)'] === 'number' ? item['Prix actuel (TND)'] : 0,
  image_url: (item as Record<string, unknown>)['url_image'] as string || '',
  category: String((item as Record<string, unknown>)['Catégorie'] ?? ''),
}));

export const PRODUCTS_BY_CATEGORY: Record<string, ProductWithCategory[]> = productsJson.reduce(
  (acc, item, index) => {
    const cat = String((item as Record<string, unknown>)['Catégorie'] ?? 'Autres');
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push({
      id: `product-${index}`,
      value: item['Produit'],
      label: item['Produit'],
      price: typeof item['Prix actuel (TND)'] === 'number' ? item['Prix actuel (TND)'] : 0,
      image_url: (item as Record<string, unknown>)['url_image'] as string || '',
      category: cat,
    });
    return acc;
  },
  {} as Record<string, ProductWithCategory[]>
);

