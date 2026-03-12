'use client';

import Image from 'next/image';
import { useAuthStore } from '@/stores/auth.store';
import type { Product } from '@/types/product.types';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isAuth = useAuthStore((state) => state.isAuth);
  const { title, category, price, thumbnail } = product;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={thumbnail}
          alt={title}
          fill
          className={styles.image}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
        />
      </div>

      <div className={styles.content}>
        <span className={styles.category}>{category}</span>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.bottom}>
          <span className={styles.price}>${price.toFixed(2)}</span>

          {isAuth && (
            <button type="button" className={styles.button}>
              Add to cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}