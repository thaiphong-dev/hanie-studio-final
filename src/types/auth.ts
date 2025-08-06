// Authentication Types
export interface User {
  id: string;
  phone: string;
  fullName?: string;
  role: string;
  isActive: boolean;
  points: number;
  createdAt: string;
  address?: string;
  avatarUrl?: string;
}

export interface LoginCredentials {
  phone: string;
  password: string;
}

export interface RegisterCredentials {
  phone: string;
  password: string;
  full_name: string;
  address?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    accessToken: string;
    user: User;
  };
  message: string;
}

export interface RegisterResponse {
  success: boolean;
  data: {
    user_id: string;
  };
  message: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRehydrated: boolean;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
} 