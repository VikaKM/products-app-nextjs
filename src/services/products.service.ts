import { api } from './api';
import type { ProductsResponse } from '@/types/product.types';

export async function getProducts(limit = 12) {
  const { data } = await api.get<ProductsResponse>('/products', {
    params: {
      limit,
    },
  });

  return data;
}