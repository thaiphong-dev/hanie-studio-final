import { useAuth } from "@/stores/authStore";
import { useQuery } from "@tanstack/react-query";
import axiosClient from "@/lib/axiosClient";

export function useMe() {
  const { accessToken, setUser } = useAuth();

  const enabled = Boolean(accessToken); // chỉ gọi khi đã có token
  const query = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await axiosClient.get("/api/auth/me");
      const user = res.data?.[0];
      setUser(user);
      return user;
    },
    enabled,
    retry: false,
    staleTime: 1000 * 60 * 5, // cache 5 phút
  });

  return query;
}
