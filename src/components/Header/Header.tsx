import Link from 'next/link';
import Container from '../Container/Container';
import styles from './Header.module.scss';

export default function Header() {
  return (
    <div className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            Abelohost Shop<span>.</span>
          </Link>

          <div className={styles.banner}>600 x 70</div>
        </div>
      </Container>
    </div>
  );
}
