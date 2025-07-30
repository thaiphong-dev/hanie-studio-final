/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
  Box,
  Tabs,
  Tab,
  Grid,
} from "@mui/material";
import {
  Save as SaveIcon,
  Upload as UploadIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import { toast } from "sonner";

interface BusinessHours {
  open: string;
  close: string;
  isOpen: boolean;
}

interface BusinessHoursState {
  monday: BusinessHours;
  tuesday: BusinessHours;
  wednesday: BusinessHours;
  thursday: BusinessHours;
  friday: BusinessHours;
  saturday: BusinessHours;
  sunday: BusinessHours;
}

interface GeneralSettings {
  studioName: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  logo: string;
  favicon: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  appointmentReminders: boolean;
  marketingEmails: boolean;
  adminNewBooking: boolean;
  adminCancelledBooking: boolean;
}

interface UserSettings {
  allowRegistration: boolean;
  requireEmailVerification: boolean;
  allowSocialLogin: boolean;
  sessionTimeout: number;
}

interface PaymentSettings {
  currency: string;
  acceptCash: boolean;
  acceptCreditCard: boolean;
  acceptBankTransfer: boolean;
  taxRate: number;
  depositRequired: boolean;
  depositPercentage: number;
}

export default function SettingsPage() {
  const { language } = useStore();
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);

  // General settings
  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>({
    studioName: "Hanie Studio",
    email: "info@haniestudio.com",
    phone: "+84 967 273 066",
    address: "55 Nguyen Nhac, Quy Nhon, Binh Dinh",
    website: "https://haniestudio.com",
    logo: "/logo.png",
    favicon: "/favicon.ico",
  });

  // Business hours
  const [businessHours, setBusinessHours] = useState<BusinessHoursState>({
    monday: { open: "09:00", close: "20:00", isOpen: true },
    tuesday: { open: "09:00", close: "20:00", isOpen: true },
    wednesday: { open: "09:00", close: "20:00", isOpen: true },
    thursday: { open: "09:00", close: "20:00", isOpen: true },
    friday: { open: "09:00", close: "20:00", isOpen: true },
    saturday: { open: "09:00", close: "20:00", isOpen: true },
    sunday: { open: "00:00", close: "00:00", isOpen: false },
  });

  // Notification settings
  const [notificationSettings, setNotificationSettings] =
    useState<NotificationSettings>({
      emailNotifications: true,
      smsNotifications: true,
      appointmentReminders: true,
      marketingEmails: false,
      adminNewBooking: true,
      adminCancelledBooking: true,
    });

  // User settings
  const [userSettings, setUserSettings] = useState<UserSettings>({
    allowRegistration: true,
    requireEmailVerification: true,
    allowSocialLogin: true,
    sessionTimeout: 30,
  });

  // Payment settings
  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings>({
    currency: "VND",
    acceptCash: true,
    acceptCreditCard: false,
    acceptBankTransfer: true,
    taxRate: 0,
    depositRequired: false,
    depositPercentage: 0,
  });

  // Handle save settings
  const handleSaveSettings = () => {
    setIsSaving(true);

    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      toast.success(language === "en" ? "Settings saved" : "Đã lưu cài đặt", {
        description:
          language === "en"
            ? "Your settings have been saved successfully"
            : "Cài đặt của bạn đã được lưu thành công",
      });
    }, 1000);
  };

  // Update general settings
  const updateGeneralSettings = (
    field: keyof GeneralSettings,
    value: string
  ) => {
    setGeneralSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Update business hours
  const updateBusinessHours = (
    day: keyof BusinessHoursState,
    field: keyof BusinessHours,
    value: string | boolean
  ) => {
    setBusinessHours((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  const translateDay = (day: string, language: string) => {
    if (language === "en") {
      return day.charAt(0).toUpperCase() + day.slice(1);
    }
    const translations: { [key: string]: { [key: string]: string } } = {
      monday: { vi: "Thứ Hai" },
      tuesday: { vi: "Thứ Ba" },
      wednesday: { vi: "Thứ Tư" },
      thursday: { vi: "Thứ Năm" },
      friday: { vi: "Thứ Sáu" },
      saturday: { vi: "Thứ Bảy" },
      sunday: { vi: "Chủ Nhật" },
    };
    return translations[day]?.[language] || day;
  };

  return (
    <Box className="space-y-6">
      <Box>
        <Typography variant="h4" className="font-bold tracking-tight">
          {language === "en" ? "Settings" : "Cài Đặt"}
        </Typography>
        <Typography color="text.secondary">
          {language === "en"
            ? "Manage your studio settings and preferences"
            : "Quản lý cài đặt và tùy chọn của studio"}
        </Typography>
      </Box>

      <Tabs
        value={activeTab}
        onChange={(_, newValue) => setActiveTab(newValue)}
      >
        <Tab label={language === "en" ? "General" : "Chung"} value="general" />
        <Tab
          label={language === "en" ? "Business Hours" : "Giờ Làm Việc"}
          value="hours"
        />
        <Tab
          label={language === "en" ? "Notifications" : "Thông Báo"}
          value="notifications"
        />
        <Tab label={language === "en" ? "Users" : "Người Dùng"} value="users" />
        <Tab
          label={language === "en" ? "Payments" : "Thanh Toán"}
          value="payments"
        />
      </Tabs>

      {/* General Settings */}
      {activeTab === "general" && (
        <Box className="space-y-4">
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en" ? "Studio Information" : "Thông Tin Studio"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "Update your studio details and contact information"
                  : "Cập nhật thông tin chi tiết và liên hệ của studio"}
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label={language === "en" ? "Studio Name" : "Tên Studio"}
                    value={generalSettings.studioName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateGeneralSettings("studioName", e.target.value)
                    }
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={generalSettings.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateGeneralSettings("email", e.target.value)
                    }
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label={language === "en" ? "Phone Number" : "Số Điện Thoại"}
                    value={generalSettings.phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateGeneralSettings("phone", e.target.value)
                    }
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label={language === "en" ? "Website" : "Trang Web"}
                    value={generalSettings.website}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateGeneralSettings("website", e.target.value)
                    }
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label={language === "en" ? "Address" : "Địa Chỉ"}
                    value={generalSettings.address}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateGeneralSettings("address", e.target.value)
                    }
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en" ? "Branding" : "Thương Hiệu"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "Customize your studio's visual identity"
                  : "Tùy chỉnh nhận diện thương hiệu của studio"}
              </Typography>
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Box className="space-y-4">
                    <Typography>
                      {language === "en" ? "Logo" : "Logo"}
                    </Typography>
                    <Box
                      className="border rounded-md p-4 flex flex-col items-center justify-center"
                      sx={{ borderColor: "divider" }}
                    >
                      <Box className="w-40 h-20 bg-muted flex items-center justify-center mb-4">
                        <img
                          src={generalSettings.logo || "/placeholder.svg"}
                          alt="Logo"
                          className="max-w-full max-h-full"
                        />
                      </Box>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<UploadIcon />}
                      >
                        {language === "en" ? "Upload Logo" : "Tải Lên Logo"}
                      </Button>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Box className="space-y-4">
                    <Typography>
                      {language === "en" ? "Favicon" : "Favicon"}
                    </Typography>
                    <Box
                      className="border rounded-md p-4 flex flex-col items-center justify-center"
                      sx={{ borderColor: "divider" }}
                    >
                      <Box className="w-16 h-16 bg-muted flex items-center justify-center mb-4">
                        <img
                          src={generalSettings.favicon || "/placeholder.svg"}
                          alt="Favicon"
                          className="max-w-full max-h-full"
                        />
                      </Box>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<UploadIcon />}
                      >
                        {language === "en"
                          ? "Upload Favicon"
                          : "Tải Lên Favicon"}
                      </Button>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
            <Box
              className="flex justify-end p-4 border-t"
              sx={{ borderColor: "divider" }}
            >
              <Button
                variant="outlined"
                className="mr-2"
                startIcon={<RefreshIcon />}
              >
                {language === "en" ? "Reset" : "Đặt Lại"}
              </Button>
              <Button
                variant="contained"
                onClick={handleSaveSettings}
                disabled={isSaving}
                startIcon={<SaveIcon />}
              >
                {isSaving
                  ? language === "en"
                    ? "Saving..."
                    : "Đang Lưu..."
                  : language === "en"
                  ? "Save Changes"
                  : "Lưu Thay Đổi"}
              </Button>
            </Box>
          </Card>
        </Box>
      )}

      {/* Business Hours */}
      {activeTab === "hours" && (
        <Box className="space-y-4">
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en" ? "Business Hours" : "Giờ Làm Việc"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "Set your studio's operating hours"
                  : "Thiết lập giờ hoạt động của studio"}
              </Typography>
              <Box className="space-y-4">
                {Object.entries(businessHours).map(([day, hours]) => (
                  <Box key={day} className="flex items-center justify-between">
                    <Box className="w-1/4">
                      <Typography>
                        {language === "en"
                          ? day.charAt(0).toUpperCase() + day.slice(1)
                          : translateDay(day, language)}
                      </Typography>
                    </Box>
                    <Box className="flex items-center gap-4">
                      <FormControlLabel
                        control={
                          <Switch
                            checked={hours.isOpen}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                              updateBusinessHours(
                                day as keyof BusinessHoursState,
                                "isOpen",
                                e.target.checked
                              )
                            }
                          />
                        }
                        label=""
                      />
                      <Box className="grid grid-cols-2 gap-2">
                        <TextField
                          type="time"
                          value={hours.open}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            updateBusinessHours(
                              day as keyof BusinessHoursState,
                              "open",
                              e.target.value
                            )
                          }
                          disabled={!hours.isOpen}
                        />
                        <TextField
                          type="time"
                          value={hours.close}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            updateBusinessHours(
                              day as keyof BusinessHoursState,
                              "close",
                              e.target.value
                            )
                          }
                          disabled={!hours.isOpen}
                        />
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
            <Box
              className="flex justify-end p-4 border-t"
              sx={{ borderColor: "divider" }}
            >
              <Button
                variant="contained"
                onClick={handleSaveSettings}
                disabled={isSaving}
                startIcon={<SaveIcon />}
              >
                {isSaving
                  ? language === "en"
                    ? "Saving..."
                    : "Đang Lưu..."
                  : language === "en"
                  ? "Save Changes"
                  : "Lưu Thay Đổi"}
              </Button>
            </Box>
          </Card>
        </Box>
      )}

      {/* Notification Settings */}
      {activeTab === "notifications" && (
        <Box className="space-y-4">
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en"
                  ? "Notification Settings"
                  : "Cài Đặt Thông Báo"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "Manage your notification preferences"
                  : "Quản lý tùy chọn thông báo của bạn"}
              </Typography>
              <Box className="space-y-2">
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNotificationSettings((prev) => ({
                          ...prev,
                          emailNotifications: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en"
                      ? "Email Notifications"
                      : "Thông Báo Email"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.smsNotifications}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNotificationSettings((prev) => ({
                          ...prev,
                          smsNotifications: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en" ? "SMS Notifications" : "Thông Báo SMS"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.appointmentReminders}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNotificationSettings((prev) => ({
                          ...prev,
                          appointmentReminders: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en" ? "Appointment Reminders" : "Lời Nhắc Hẹn"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.marketingEmails}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNotificationSettings((prev) => ({
                          ...prev,
                          marketingEmails: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en" ? "Marketing Emails" : "Email Tiếp Thị"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.adminNewBooking}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNotificationSettings((prev) => ({
                          ...prev,
                          adminNewBooking: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en"
                      ? "Admin New Booking"
                      : "Đặt Chỗ Mới (Admin)"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.adminCancelledBooking}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNotificationSettings((prev) => ({
                          ...prev,
                          adminCancelledBooking: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en"
                      ? "Admin Cancelled Booking"
                      : "Hủy Đặt Chỗ (Admin)"
                  }
                />
              </Box>
            </CardContent>
            <Box
              className="flex justify-end p-4 border-t"
              sx={{ borderColor: "divider" }}
            >
              <Button
                variant="contained"
                onClick={handleSaveSettings}
                disabled={isSaving}
                startIcon={<SaveIcon />}
              >
                {isSaving
                  ? language === "en"
                    ? "Saving..."
                    : "Đang Lưu..."
                  : language === "en"
                  ? "Save Changes"
                  : "Lưu Thay Đổi"}
              </Button>
            </Box>
          </Card>
        </Box>
      )}

      {/* User Settings */}
      {activeTab === "users" && (
        <Box className="space-y-4">
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en" ? "User Settings" : "Cài Đặt Người Dùng"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "Manage user registration and authentication settings"
                  : "Quản lý cài đặt đăng ký và xác thực người dùng"}
              </Typography>
              <Box className="space-y-2">
                <FormControlLabel
                  control={
                    <Switch
                      checked={userSettings.allowRegistration}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setUserSettings((prev) => ({
                          ...prev,
                          allowRegistration: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en"
                      ? "Allow Registration"
                      : "Cho Phép Đăng Ký"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={userSettings.requireEmailVerification}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setUserSettings((prev) => ({
                          ...prev,
                          requireEmailVerification: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en"
                      ? "Require Email Verification"
                      : "Yêu Cầu Xác Minh Email"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={userSettings.allowSocialLogin}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setUserSettings((prev) => ({
                          ...prev,
                          allowSocialLogin: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en"
                      ? "Allow Social Login"
                      : "Cho Phép Đăng Nhập Mạng Xã Hội"
                  }
                />
                <Divider />
                <Box className="space-y-2">
                  <Typography>
                    {language === "en"
                      ? "Session Timeout (minutes)"
                      : "Thời Gian Chờ Phiên (phút)"}
                  </Typography>
                  <TextField
                    type="number"
                    value={userSettings.sessionTimeout.toString()}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setUserSettings((prev) => ({
                        ...prev,
                        sessionTimeout: Number.parseInt(e.target.value),
                      }))
                    }
                  />
                </Box>
              </Box>
            </CardContent>
            <Box
              className="flex justify-end p-4 border-t"
              sx={{ borderColor: "divider" }}
            >
              <Button
                variant="contained"
                onClick={handleSaveSettings}
                disabled={isSaving}
                startIcon={<SaveIcon />}
              >
                {isSaving
                  ? language === "en"
                    ? "Saving..."
                    : "Đang Lưu..."
                  : language === "en"
                  ? "Save Changes"
                  : "Lưu Thay Đổi"}
              </Button>
            </Box>
          </Card>
        </Box>
      )}

      {/* Payment Settings */}
      {activeTab === "payments" && (
        <Box className="space-y-4">
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en" ? "Payment Settings" : "Cài Đặt Thanh Toán"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "Configure your payment options and preferences"
                  : "Cấu hình các tùy chọn và tùy chọn thanh toán của bạn"}
              </Typography>
              <Box className="space-y-2">
                <Box className="space-y-2">
                  <Typography>
                    {language === "en" ? "Currency" : "Tiền Tệ"}
                  </Typography>
                  <TextField
                    value={paymentSettings.currency}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setPaymentSettings((prev) => ({
                        ...prev,
                        currency: e.target.value,
                      }))
                    }
                  />
                </Box>
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={paymentSettings.acceptCash}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setPaymentSettings((prev) => ({
                          ...prev,
                          acceptCash: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en" ? "Accept Cash" : "Chấp Nhận Tiền Mặt"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={paymentSettings.acceptCreditCard}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setPaymentSettings((prev) => ({
                          ...prev,
                          acceptCreditCard: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en"
                      ? "Accept Credit Card"
                      : "Chấp Nhận Thẻ Tín Dụng"
                  }
                />
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={paymentSettings.acceptBankTransfer}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setPaymentSettings((prev) => ({
                          ...prev,
                          acceptBankTransfer: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en"
                      ? "Accept Bank Transfer"
                      : "Chấp Nhận Chuyển Khoản Ngân Hàng"
                  }
                />
                <Divider />
                <Box className="space-y-2">
                  <Typography>
                    {language === "en" ? "Tax Rate (%)" : "Thuế (%)"}
                  </Typography>
                  <TextField
                    type="number"
                    value={paymentSettings.taxRate.toString()}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setPaymentSettings((prev) => ({
                        ...prev,
                        taxRate: Number.parseFloat(e.target.value),
                      }))
                    }
                  />
                </Box>
                <Divider />
                <FormControlLabel
                  control={
                    <Switch
                      checked={paymentSettings.depositRequired}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setPaymentSettings((prev) => ({
                          ...prev,
                          depositRequired: e.target.checked,
                        }))
                      }
                    />
                  }
                  label={
                    language === "en" ? "Deposit Required" : "Yêu Cầu Đặt Cọc"
                  }
                />
                <Divider />
                <Box className="space-y-2">
                  <Typography>
                    {language === "en"
                      ? "Deposit Percentage (%)"
                      : "Phần Trăm Đặt Cọc (%)"}
                  </Typography>
                  <TextField
                    type="number"
                    value={paymentSettings.depositPercentage.toString()}
                    disabled={!paymentSettings.depositRequired}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setPaymentSettings((prev) => ({
                        ...prev,
                        depositPercentage: Number.parseFloat(e.target.value),
                      }))
                    }
                  />
                </Box>
              </Box>
            </CardContent>
            <Box
              className="flex justify-end p-4 border-t"
              sx={{ borderColor: "divider" }}
            >
              <Button
                variant="contained"
                onClick={handleSaveSettings}
                disabled={isSaving}
                startIcon={<SaveIcon />}
              >
                {isSaving
                  ? language === "en"
                    ? "Saving..."
                    : "Đang Lưu..."
                  : language === "en"
                  ? "Save Changes"
                  : "Lưu Thay Đổi"}
              </Button>
            </Box>
          </Card>
        </Box>
      )}
    </Box>
  );
}
