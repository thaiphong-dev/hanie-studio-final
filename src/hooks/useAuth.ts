import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/stores/authStore";
import { useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const { setAccessToken, setUser } = useAuth();
  const router = useRouter();
  
  return useMutation({
    mutationFn: async ({
      phone,
      password,
    }: {
      phone: string;
      password: string;
    }) => {
      const res = await axios.post("/api/auth/login", {
        phone,
        password,
      });
      return res.data;
    },
    onSuccess: (data) => {
      setAccessToken(data.data.accessToken);
      setUser(data.data.user);
      queryClient.invalidateQueries({ queryKey: ["me"] });
      
      // Check if there's a redirect path stored
      const redirectPath = sessionStorage.getItem('redirectAfterLogin');
      if (redirectPath) {
        sessionStorage.removeItem('redirectAfterLogin');
        router.push(redirectPath);
      } else {
        // Default redirect based on user role
        const user = data.data.user;
        if (user?.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/me");
        }
      }
    },
  });
};

export const useRegister = () => {
  const router = useRouter();
  
  return useMutation({
    mutationFn: async ({
      phone,
      password,
      full_name,
    }: {
      phone: string;
      password: string;
      full_name: string;
    }) => {
      const res = await axios.post("/api/auth/register", {
        phone,
        password,
        full_name,
      });
      return res.data;
    },
    onSuccess: (data) => {
      // Redirect to login after successful registration
      router.push("/login");
    },
    onError: (error: any) => {
      // Handle registration errors
      console.error("Registration error:", error);
    },
  });
};

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { clearUser } = useAuth();

  return useMutation({
    mutationFn: async () => {
      await axios.post("/api/auth/logout");
    },
    onSuccess: async () => {
      clearUser();
      await queryClient.clear();
      router.push("/login");
    },
  });
}

// Tự động refresh token (nếu muốn gọi ở layout hoặc client.ts)
export function useAutoRefreshToken(token: string | undefined) {
  useEffect(() => {
    if (token && token.length > 0) {
      const interval = setInterval(async () => {
        try {
          await axios.post("/api/auth/refresh");
        } catch (error) {
          console.error("Refresh token failed:", error);
        }
      }, 1000 * 60 * 10); // mỗi 10 phút
      return () => clearInterval(interval);
    }
    return;
  }, [token]);
}
