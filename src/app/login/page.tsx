import AppLayout from '@/components/AppLayout/AppLayout';
import Container from '@/components/Container/Container';
import LoginForm from '@/components/LoginForm/LoginForm';
import styles from './page.module.scss';

export default function LoginPage() {
  return (
    <AppLayout>
      <Container>
        <section className={styles.section}>
          <div className={styles.card}>
            <h1 className={styles.title}>Login</h1>
            <LoginForm />
          </div>
        </section>
      </Container>
    </AppLayout>
  );
}