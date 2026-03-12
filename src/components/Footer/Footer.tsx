'use client';

import { useAuthStore } from '@/stores/auth.store';
import Container from '../Container/Container';
import styles from './Footer.module.scss';

export default function Footer() {
  const year = new Date().getFullYear();
  const isAuth = useAuthStore((state) => state.isAuth);
  const user = useAuthStore((state) => state.user);

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <span>{year}</span>
          {isAuth && user && <span>Logged as {user.email}</span>}
        </div>
      </Container>
    </footer>
  );
}