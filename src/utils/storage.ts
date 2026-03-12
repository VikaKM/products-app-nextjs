import type { User } from '@/types/auth.types';

const AUTH_STORAGE_KEY = 'ab_host_auth';

interface StoredAuthData {
  user: User;
  token: string;
}

export function saveAuthToStorage(user: User, token: string) {
  if (typeof window === 'undefined') {
    return;
  }

  const data: StoredAuthData = { user, token };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
}

export function getAuthFromStorage(): StoredAuthData | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const rawData = localStorage.getItem(AUTH_STORAGE_KEY);

  if (!rawData) {
    return null;
  }

  try {
    return JSON.parse(rawData) as StoredAuthData;
  } catch {
    return null;
  }
}

export function removeAuthFromStorage() {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.removeItem(AUTH_STORAGE_KEY);
}