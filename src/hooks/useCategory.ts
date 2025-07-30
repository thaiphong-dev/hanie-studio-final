import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useCategory() {
  const query = useQuery({
    queryKey: ["category"],
    queryFn: async () => {
      const res = await axios.get("/api/category/getAllCategories");
      return res.data;
    },
    retry: 1,
    staleTime: Infinity,
  });

  return query;
}
