// lib/axiosClient.ts
import axios from "axios";
import { useAuth } from "@/stores/authStore";

const axiosClient = axios.create();

axiosClient.interceptors.request.use((config) => {
  const token = useAuth.getState().accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
