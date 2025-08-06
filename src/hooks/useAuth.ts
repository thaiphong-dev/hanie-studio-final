import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/stores/authStore";
import { LoginCredentials, RegisterCredentials, AuthResponse, RegisterResponse, User } from "@/types/auth";
import axios from "axios";

// API functions
const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await axios.post("/api/auth/login", credentials);
    return response.data;
  },
  
  register: async (credentials: RegisterCredentials): Promise<RegisterResponse> => {
    const response = await axios.post("/api/auth/register", credentials);
    return response.data;
  },
  
  logout: async (): Promise<void> => {
    await axios.post("/api/auth/logout");
  },
  
  refresh: async (): Promise<AuthResponse> => {
    const response = await axios.post("/api/auth/refresh");
    return response.data;
  },
  
  me: async (): Promise<{ success: boolean; data: User }> => {
    const response = await axios.get("/api/auth/me");
    return response.data;
  }
};

// Custom hooks
export const useLogin = () => {
  const queryClient = useQueryClient();
  const { login, setLoading } = useAuthStore();
  
  return useMutation({
    mutationFn: authApi.login,
    onMutate: () => {
      setLoading(true);
    },
    onSuccess: (data) => {
      // Use the new login method that sets all auth state at once
      login(data.data.user, data.data.accessToken);
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
    onError: (error) => {
      console.error("Login error:", error);
    },
    onSettled: () => {
      setLoading(false);
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: authApi.register,
    onError: (error) => {
      console.error("Registration error:", error);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const { clearUser, setLoading } = useAuthStore();

  return useMutation({
    mutationFn: authApi.logout,
    onMutate: () => {
      setLoading(true);
    },
    onSuccess: async () => {
      clearUser();
      await queryClient.clear();
    },
    onError: (error) => {
      console.error("Logout error:", error);
      // Force logout even if there's an error
      clearUser();
      queryClient.clear();
    },
    onSettled: () => {
      setLoading(false);
    },
  });
};

export const useRefreshToken = () => {
  const { setUser, setAccessToken } = useAuthStore();
  
  return useMutation({
    mutationFn: authApi.refresh,
    onSuccess: (data) => {
      setAccessToken(data.data.accessToken);
      if (data.data.user) {
        setUser(data.data.user);
      }
    },
    onError: (error) => {
      console.error("Token refresh failed:", error);
    },
  });
};

export const useMe = () => {
  const { accessToken } = useAuthStore();
  
  return useQuery({
    queryKey: ["me"],
    queryFn: authApi.me,
    enabled: !!accessToken,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
