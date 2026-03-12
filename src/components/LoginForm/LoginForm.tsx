'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth.store';
import styles from './LoginForm.module.scss';

interface FormValues {
  username: string;
  password: string;
}

interface FormErrors {
  username?: string;
  password?: string;
}

const initialValues: FormValues = {
  username: '',
  password: '',
};

export default function LoginForm() {
  const router = useRouter();

  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const isAuth = useAuthStore((state) => state.isAuth);
  const clearError = useAuthStore((state) => state.clearError);

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (isAuth) {
      router.push('/');
    }
  }, [isAuth, router]);

  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  const validateForm = (formValues: FormValues) => {
    const nextErrors: FormErrors = {};
    const username = formValues.username.trim();
    const password = formValues.password.trim();

    if (!username) {
      nextErrors.username = 'Username is required';
    } else if (username.length < 3) {
      nextErrors.username = 'Minimum 3 characters';
    }

    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 3) {
      nextErrors.password = 'Minimum 3 characters';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));

    if (error) {
      clearError();
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    await login({
      username: values.username.trim(),
      password: values.password.trim(),
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          name="username"
          placeholder="Username"
          autoComplete="username"
          aria-invalid={Boolean(errors.username)}
          value={values.username}
          onChange={(event) => handleChange('username', event.target.value)}
        />
        {errors.username && (
          <span className={styles.fieldError}>{errors.username}</span>
        )}
      </div>

      <div className={styles.field}>
        <input
          className={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          value={values.password}
          onChange={(event) => handleChange('password', event.target.value)}
        />
        {errors.password && (
          <span className={styles.fieldError}>{errors.password}</span>
        )}
      </div>

      {error && <div className={styles.formError}>{error}</div>}

      <button className={styles.button} type="submit" disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Login'}
      </button>
    </form>
  );
}