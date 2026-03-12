import AppLayout from '@/components/AppLayout/AppLayout';
import Container from '@/components/Container/Container';
import ProductsSection from '@/components/ProductsSection/ProductsSection';
import styles from './page.module.scss';

export default function HomePage() {
  return (
    <AppLayout>
      <Container>
        <section className={styles.section}>
          <h1 className={styles.title}>Latest Products</h1>
          <ProductsSection />
        </section>
      </Container>
    </AppLayout>
  );
}