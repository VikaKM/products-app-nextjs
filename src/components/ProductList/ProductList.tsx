import type { Product } from '@/types/product.types';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductList.module.scss';

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  return (
    <ul className={styles.grid}>
      {products.map((product) => (
        <li key={product.id} className={styles.item}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
