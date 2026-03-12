'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaUser } from 'react-icons/fa';
import { useAuthStore } from '@/stores/auth.store';
import Container from '../Container/Container';
import styles from './TopBar.module.scss';

export default function TopBar() {
  const router = useRouter();

  const isAuth = useAuthStore((state) => state.isAuth);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className={styles.topBar}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.info}>
            <span className={styles.infoItem}>
              <FaPhoneAlt className={styles.icon} />
              +021-95-51-84
            </span>

            <span className={styles.infoItem}>
              <FaEnvelope className={styles.icon} />
              shop@abelohost.com
            </span>

            <span className={styles.infoItem}>
              <FaMapMarkerAlt className={styles.icon} />
              1734 Stonecoal Road
            </span>
          </div>

          <div className={styles.auth}>
            {isAuth && user ? (
              <div className={styles.userBlock}>
                <span className={styles.infoItem}>
                  <FaUser className={styles.icon} />
                  {user.firstName} {user.lastName}
                </span>

                <button
                  type="button"
                  className={styles.authButton}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" className={styles.authLink}>
                <span className={styles.infoItem}>
                  <FaUser className={styles.icon} />
                  Login
                </span>
              </Link>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}