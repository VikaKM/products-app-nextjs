import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import NavBar from '../NavBar/NavBar';
import TopBar from '../TopBar/TopBar';
import styles from './AppLayout.module.scss';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className={styles.page}>
      <TopBar />
      <Header />
      <NavBar />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
