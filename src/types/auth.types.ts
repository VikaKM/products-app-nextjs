export interface LoginPayload {
  username: string;
  password: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  email: string;
  username: string;
  image?: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  email: string;
  username: string;
  image?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuth: boolean;
  isLoading: boolean;
  error: string | null;
  login: (payload: LoginPayload) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
  setUserFromStorage: (user: User, token: string) => void;
}