import { useQuery } from "@tanstack/react-query";
import axiosClient from "@/lib/axiosClient";

export function useService(categoryCode?: string) {
  const query = useQuery({
    queryKey: ["services", categoryCode],
    queryFn: async () => {
      const params = categoryCode ? `?categoryCode=${categoryCode}` : "";
      const res = await axiosClient.get(`/api/services/getServices${params}`);
      return res.data;
    },
    retry: 1,
    staleTime: Infinity,
  });

  return query;
}
