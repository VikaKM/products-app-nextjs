import Link from 'next/link';
import Container from '../Container/Container';
import styles from './NavBar.module.scss';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '#', label: 'Hot Deals' },
  { href: '#', label: 'Categories' },
  { href: '#', label: 'Laptops' },
  { href: '#', label: 'Smartphones' },
  { href: '#', label: 'Cameras' },
  { href: '#', label: 'Accessories' },
];

export default function NavBar() {
  return (
    <nav className={styles.nav}>
      <Container>
        <ul className={styles.list}>
          {navItems.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className={styles.link}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
