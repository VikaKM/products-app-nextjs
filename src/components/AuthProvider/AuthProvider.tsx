'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { getAuthFromStorage } from '@/utils/storage';

interface AuthProviderProps {
  children: React.ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const setUserFromStorage = useAuthStore((state) => state.setUserFromStorage);

  useEffect(() => {
    const savedAuth = getAuthFromStorage();

    if (savedAuth) {
      setUserFromStorage(savedAuth.user, savedAuth.token);
    }
  }, [setUserFromStorage]);

  return children;
}
