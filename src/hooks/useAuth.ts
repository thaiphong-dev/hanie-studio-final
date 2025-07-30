import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/stores/authStore";
import { useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const { setAccessToken } = useAuth();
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
      setAccessToken(data.accessToken);
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
  });
};

export const useRegister = () =>
  useMutation({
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
  });

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async () => {
      await axios.post("/api/auth/logout");
    },
    onSuccess: async () => {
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
