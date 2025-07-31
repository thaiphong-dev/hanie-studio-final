import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Typography,
  Box,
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
import { useRegister } from "@/hooks/useAuth";
import { useFormik } from "formik";
import * as Yup from "yup";
import AuthRedirect from "@/components/common/AuthRedirect";

interface RegisterFormValues {
  fullName: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
}

// Validation schema
const validationSchema = Yup.object({
  fullName: Yup.string()
    .required("Full name is required")
    .min(2, "Full name must be at least 2 characters"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Phone number must contain only digits")
    .min(10, "Phone number must be at least 10 digits"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
  agreeTerms: Yup.boolean().oneOf(
    [true],
    "You must agree to the terms and conditions"
  ),
});

export default function RegisterPage() {
  const { language } = useStore();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });
  const { mutateAsync: register, isPending: isLoading } = useRegister();

  const formik = useFormik<RegisterFormValues>({
    initialValues: {
      fullName: "",
      phone: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false,
    },
    validationSchema,
    onSubmit: async (values: RegisterFormValues) => {
      try {
        await register({
          full_name: values.fullName,
          phone: values.phone,
          password: values.password,
        });
        setSnackbar({
          open: true,
          message:
            language === "en"
              ? "Registration successful. Your account has been created. Please log in."
              : "Đăng ký thành công. Tài khoản của bạn đã được tạo. Vui lòng đăng nhập.",
          severity: "success",
        });
      } catch (error: any) {
        setSnackbar({
          open: true,
          message:
            language === "en"
              ? error?.response?.data?.message || "Registration failed. Please try again later."
              : error?.response?.data?.message || "Đăng ký thất bại. Vui lòng thử lại sau.",
          severity: "error",
        });
      }
    },
  });

  return (
    <AuthRedirect>
      <Box className="flex flex-col min-h-screen">
        <main className="flex-grow pt-24 bg-background text-accent">
        <Box className="container-custom pb-8">
          <Box className="max-w-md mx-auto">
            <Box className="text-center mb-4">
              <Typography variant="h4" className="mb-2">
                {language === "en" ? "Create an Account" : "Tạo Tài Khoản"}
              </Typography>
              <Typography color="text.secondary" fontSize={14}>
                {language === "en"
                  ? "Join Hanie Studio to book appointments and manage your beauty journey"
                  : "Tham gia Hanie Studio để đặt lịch và quản lý hành trình làm đẹp của bạn"}
              </Typography>
            </Box>

            <Box className="bg-background border  rounded-lg shadow-sm p-6 mb-6">
              <form
                onSubmit={formik.handleSubmit}
                className="space-y-6"
                noValidate
              >
                <TextField
                  fullWidth
                  id="fullName"
                  name="fullName"
                  label={language === "en" ? "Full Name" : "Họ và Tên"}
                  value={formik.values.fullName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.fullName && Boolean(formik.errors.fullName)
                  }
                  helperText={formik.touched.fullName && formik.errors.fullName}
                />

                <TextField
                  fullWidth
                  id="phone"
                  name="phone"
                  type="tel"
                  label={language === "en" ? "Phone Number" : "Số Điện Thoại"}
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.phone && Boolean(formik.errors.phone)}
                  helperText={formik.touched.phone && formik.errors.phone}
                />

                <Box className="relative">
                  <TextField
                    fullWidth
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    label={language === "en" ? "Password" : "Mật Khẩu"}
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.password && Boolean(formik.errors.password)
                    }
                    helperText={
                      formik.touched.password && formik.errors.password
                    }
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

                <Box className="relative">
                  <TextField
                    fullWidth
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    label={
                      language === "en"
                        ? "Confirm Password"
                        : "Xác Nhận Mật Khẩu"
                    }
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.confirmPassword &&
                      Boolean(formik.errors.confirmPassword)
                    }
                    helperText={
                      formik.touched.confirmPassword &&
                      formik.errors.confirmPassword
                    }
                  />
                  <IconButton
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    sx={{ position: "absolute", right: 8, top: 24 }}
                  >
                    {showConfirmPassword ? (
                      <VisibilityOff fontSize="small" />
                    ) : (
                      <Visibility fontSize="small" />
                    )}
                  </IconButton>
                </Box>

                <FormControlLabel
                  control={
                    <Checkbox
                      name="agreeTerms"
                      checked={formik.values.agreeTerms}
                      onChange={formik.handleChange}
                      sx={{ mt: 0.5 }}
                    />
                  }
                  label={
                    <Typography variant="body2" color="text.secondary">
                      {language === "en"
                        ? "I agree to the Terms of Service and Privacy Policy"
                        : "Tôi đồng ý với Điều khoản dịch vụ và Chính sách bảo mật"}
                    </Typography>
                  }
                />
                {formik.touched.agreeTerms && formik.errors.agreeTerms && (
                  <Typography color="error" variant="caption" sx={{ ml: 1 }}>
                    {formik.errors.agreeTerms}
                  </Typography>
                )}

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="primary"
                  disabled={isLoading}
                  startIcon={
                    isLoading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : null
                  }
                >
                  {isLoading
                    ? language === "en"
                      ? "Creating account..."
                      : "Đang tạo tài khoản..."
                    : language === "en"
                    ? "Create Account"
                    : "Tạo Tài Khoản"}
                </Button>
              </form>
            </Box>

            <Divider className="my-8" />
            <Box className="grid grid-cols-2 gap-4 mb-8">
              <Button
                variant="outlined"
                type="button"
                fullWidth
                startIcon={<Facebook />}
              >
                Facebook
              </Button>
              <Button
                variant="outlined"
                type="button"
                fullWidth
                startIcon={<Instagram />}
              >
                Instagram
              </Button>
            </Box>

            <Box className="mt-8 text-center text-sm">
              <Typography color="text.secondary">
                {language === "en"
                  ? "Already have an account?"
                  : "Đã có tài khoản?"}{" "}
                <Link
                  href="/login"
                  className="text-accent hover:text-accent/80 font-medium transition-colors"
                >
                  {language === "en" ? "Sign in" : "Đăng nhập"}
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
    </AuthRedirect>
  );
}
