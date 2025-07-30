// app/components/auth-watcher.tsx
import { useAutoRefreshToken } from "@/hooks/useAuth";
import { useMe } from "@/hooks/useMe";

export function AuthWatcher() {
  const { data: user } = useMe();

  // Chỉ refresh token nếu đã login
  useAutoRefreshToken(user?.accessToken);

  return null;
}
