'use client';

import { useEffect, useState } from 'react';
import { getProducts } from '@/services/products.service';
import type { Product } from '@/types/product.types';
import { getErrorMessage } from '@/utils/getErrorMessage';
import Loader from '../Loader/Loader';
import ProductList from '../ProductList/ProductList';
import styles from './ProductsSection.module.scss';

const PRODUCTS_LIMIT = 12;

export default function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const { products } = await getProducts(PRODUCTS_LIMIT);
        setProducts(products);
      } catch (error) {
        setError(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    void loadProducts();
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <div className={styles.error}>Failed to load products: {error}</div>;
  }

  if (products.length === 0) {
    return <div className={styles.empty}>No products found.</div>;
  }

  return <ProductList products={products} />;
}