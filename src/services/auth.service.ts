import { api } from './api';
import type { LoginPayload, LoginResponse } from '@/types/auth.types';

export async function loginUser(payload: LoginPayload) {
  const { data } = await api.post<LoginResponse>('/auth/login', payload);

  return data;
}