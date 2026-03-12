'use client';

import { create } from 'zustand';
import { loginUser } from '@/services/auth.service';
import type { AuthState, LoginPayload, User } from '@/types/auth.types';
import { getErrorMessage } from '@/utils/getErrorMessage';
import { removeAuthFromStorage, saveAuthToStorage } from '@/utils/storage';

const initialState = {
  user: null,
  token: null,
  isAuth: false,
  isLoading: false,
  error: null,
};

export const useAuthStore = create<AuthState>((set) => ({
  ...initialState,

  login: async (payload: LoginPayload) => {
    set({ isLoading: true, error: null });

    try {
      const response = await loginUser(payload);
      const { accessToken, ...userData } = response;

      const user: User = userData;
      const token = accessToken;

      saveAuthToStorage(user, token);

      set({
        user,
        token,
        isAuth: true,
        isLoading: false,
        error: null,
      });

      return true;
    } catch (error) {
      set({
        ...initialState,
        error: getErrorMessage(error),
      });

      return false;
    }
  },

  logout: () => {
    removeAuthFromStorage();
    set(initialState);
  },

  clearError: () => {
    set({ error: null });
  },

  setUserFromStorage: (user: User, token: string) => {
    set({
      user,
      token,
      isAuth: true,
      isLoading: false,
      error: null,
    });
  },
}));