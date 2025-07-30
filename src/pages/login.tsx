import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  TextField,
  Typography,
  Box,
  Checkbox,
  FormControlLabel,
  Alert,
  Divider,
  IconButton,
  Snackbar,
  CircularProgress,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Facebook,
  Instagram,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import { useLogin } from "@/hooks/useAuth";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/common/button";

interface LoginFormValues {
  phone: string;
  password: string;
  rememberMe: boolean;
}

const validationSchema = Yup.object({
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Phone number must contain only digits")
    .min(10, "Phone number must be at least 10 digits")
    .max(11, "Phone number must not exceed 11 digits"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
  rememberMe: Yup.boolean(),
});

export default function LoginPage() {
  const { language } = useStore();
  const router = useRouter();
  const { mutateAsync: login, isPending: isLoading } = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const formik = useFormik<LoginFormValues>({
    initialValues: {
      phone: "",
      password: "",
      rememberMe: false,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await login({
          phone: values.phone,
          password: values.password,
        });

        setSnackbar({
          open: true,
          message:
            language === "en"
              ? "Welcome back to Hanie Studio!"
              : "Chào mừng bạn quay lại Hanie Studio!",
          severity: "success",
        });

        // Redirect based on user role
        const user = JSON.parse(localStorage.getItem("hanie_user") || "{}");
        if (user.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/me");
        }
      } catch {
        setSnackbar({
          open: true,
          message:
            language === "en"
              ? "Please check your credentials and try again"
              : "Vui lòng kiểm tra thông tin đăng nhập và thử lại",
          severity: "error",
        });
      }
    },
  });

  return (
    <Box className="flex flex-col min-h-screen justify-center">
      <main className="flex-grow pt-24 bg-background text-accent flex flex-col justify-center">
        <Box className="container-custom pb-8">
          <Box className="max-w-lg mx-auto">
            <Box className="text-center mb-4">
              <Typography variant="h3" className="mb-2">
                {language === "en" ? "Welcome Back" : "Chào Mừng Trở Lại"}
              </Typography>
              <Typography color="text.secondary" fontSize={14}>
                {language === "en"
                  ? "Sign in to access your account and bookings"
                  : "Đăng nhập để truy cập tài khoản và lịch đặt của bạn"}
              </Typography>
            </Box>

            <Box className="bg-background border  rounded-lg shadow-sm p-6 mb-6">
              <form onSubmit={formik.handleSubmit} className="space-y-6">
                <TextField
                  fullWidth
                  id="phone"
                  name="phone"
                  type="tel"
                  label={language === "en" ? "Phone number" : "Số điện thoại"}
                  placeholder={
                    language === "en"
                      ? "Enter your phone number"
                      : "Nhập số điện thoại của bạn"
                  }
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.phone && Boolean(formik.errors.phone)}
                  helperText={
                    formik.touched.phone &&
                    (language === "en"
                      ? formik.errors.phone
                      : {
                          "Phone number is required":
                            "Vui lòng nhập số điện thoại",
                          "Phone number must contain only digits":
                            "Số điện thoại chỉ được chứa số",
                          "Phone number must be at least 10 digits":
                            "Số điện thoại phải có ít nhất 10 số",
                          "Phone number must not exceed 11 digits":
                            "Số điện thoại không được vượt quá 11 số",
                        }[formik.errors.phone || ""] || formik.errors.phone)
                  }
                  required
                />

                <Box className="relative">
                  <TextField
                    fullWidth
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    label={language === "en" ? "Password" : "Mật khẩu"}
                    placeholder={
                      language === "en"
                        ? "Enter your password"
                        : "Nhập mật khẩu của bạn"
                    }
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.password && Boolean(formik.errors.password)
                    }
                    helperText={
                      formik.touched.password &&
                      (language === "en"
                        ? formik.errors.password
                        : {
                            "Password is required": "Vui lòng nhập mật khẩu",
                            "Password must be at least 6 characters":
                              "Mật khẩu phải có ít nhất 6 ký tự",
                          }[formik.errors.password || ""] ||
                          formik.errors.password)
                    }
                    required
                  />
                  <IconButton
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    sx={{ position: "absolute", right: 8, top: 24 }}
                  >
                    {showPassword ? (
                      <VisibilityOff fontSize="small" />
                    ) : (
                      <Visibility fontSize="small" />
                    )}
                  </IconButton>
                </Box>

                <Box className="flex items-center justify-between">
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="rememberMe"
                        checked={formik.values.rememberMe}
                        onChange={formik.handleChange}
                      />
                    }
                    label={
                      <Typography variant="body2">
                        {language === "en"
                          ? "Remember me"
                          : "Ghi nhớ đăng nhập"}
                      </Typography>
                    }
                  />
                  <Link
                    href="/forgot-password"
                    className="text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    {language === "en" ? "Forgot password?" : "Quên mật khẩu?"}
                  </Link>
                </Box>

                <Button
                  type="submit"
                  fullWidth
                  disabled={isLoading || !formik.isValid || !formik.dirty}
                  startIcon={
                    isLoading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : null
                  }
                >
                  {isLoading
                    ? language === "en"
                      ? "Signing in..."
                      : "Đang đăng nhập..."
                    : language === "en"
                    ? "Sign In"
                    : "Đăng Nhập"}
                </Button>
              </form>
            </Box>

            <Divider className="my-8">
              <Typography
                variant="body2"
                color="text.secondary"
                className="px-2"
              >
                {language === "en" ? "Or continue with" : "Hoặc tiếp tục với"}
              </Typography>
            </Divider>

            <Box className="grid grid-cols-2 gap-4 mb-8">
              <Button variant="outlined" fullWidth startIcon={<Facebook />}>
                Facebook
              </Button>
              <Button variant="outlined" fullWidth startIcon={<Instagram />}>
                Instagram
              </Button>
            </Box>

            <Box className="mt-8 text-center text-sm">
              <Typography color="text.secondary">
                {language === "en"
                  ? "Don't have an account?"
                  : "Chưa có tài khoản?"}{" "}
                <Link
                  href="/register"
                  className="text-accent hover:text-accent/80 font-medium transition-colors"
                >
                  {language === "en" ? "Sign up" : "Đăng ký"}
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </main>
    </Box>
  );
}
