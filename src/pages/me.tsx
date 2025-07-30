/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, Fragment } from "react";
import {
  Button,
  TextField,
  Typography,
  Box,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Avatar,
  Chip,
  Tabs,
  Tab,
  IconButton,
  Switch,
} from "@mui/material";
import {
  Person as UserIcon,
  Logout as LogOutIcon,
  Event as CalendarIcon,
  History as HistoryIcon,
  CreditCard as CreditCardIcon,
  Edit as EditIcon,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import { formatCurrency } from "@/lib/utils";
import { useLogout } from "@/hooks/useAuth";
import { useAuth } from "@/stores/authStore";
import Link from "next/link";
import { formatDate } from "@/components/utils/dateFornat";
import BookingCard from "@/components/booking-card";

interface Service {
  id: string;
  name: {
    en: string;
    vi: string;
  };
  price: {
    min: number;
  };
  duration: number;
}

interface Appointment {
  id: string;
  date: string;
  time: string;
  services: Service[];
  totalPrice: number;
  totalDuration: number;
  status: "confirmed" | "completed" | "pending" | "cancelled";
}

interface Profile {
  fullName: string | undefined;
  phone: string | undefined;
}

export default function MyAccountPage() {
  const { language } = useStore();
  const { user } = useAuth();
  const { mutateAsync: logout } = useLogout();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const [profile, setProfile] = useState<Profile>({
    fullName: user?.fullName,
    phone: user?.phone,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<Profile>({ ...profile });

  const mockAppointments: Appointment[] = [
    {
      id: "1",
      date: "2025-04-10",
      time: "14:00",
      services: [
        {
          id: "anime-foxy",
          name: { en: "Anime Foxy", vi: "Anime Foxy" },
          price: { min: 300000 },
          duration: 130,
        },
        {
          id: "gel-polish",
          name: { en: "Gel Polish", vi: "Sơn Gel" },
          price: { min: 90000 },
          duration: 45,
        },
      ],
      totalPrice: 390000,
      totalDuration: 175,
      status: "confirmed",
    },
    {
      id: "2",
      date: "2025-03-25",
      time: "10:00",
      services: [
        {
          id: "classic-lua-han",
          name: { en: "Classic Lụa Hàn", vi: "Classic Lụa Hàn" },
          price: { min: 200000 },
          duration: 90,
        },
      ],
      totalPrice: 200000,
      totalDuration: 90,
      status: "completed",
    },
    {
      id: "3",
      date: "2025-05-15",
      time: "16:30",
      services: [
        {
          id: "ombre-brows",
          name: { en: "Ombre Brows", vi: "Chân Mày Ombre" },
          price: { min: 1800000 },
          duration: 120,
        },
      ],
      totalPrice: 1800000,
      totalDuration: 120,
      status: "pending",
    },
  ];

  useEffect(() => {
    setAppointments(mockAppointments);
  }, []);

  const handleSaveProfile = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments(
      appointments.map((app) =>
        app.id === id ? { ...app, status: "cancelled" } : app
      )
    );
  };

  const filteredAppointments = appointments.filter((app) => {
    if (activeTab === "upcoming") {
      return ["confirmed", "pending"].includes(app.status);
    } else if (activeTab === "past") {
      return ["completed", "cancelled"].includes(app.status);
    }
    return true;
  });

  return (
    <Box className="flex flex-col min-h-screen">
      <main className="flex-grow pt-24 bg-background text-foreground">
        <Box className="container-custom py-16">
          <Typography variant="h4" className="mb-10">
            {language === "en" ? "My Account" : "Tài Khoản Của Tôi"}
          </Typography>

          <Box className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <Box className="lg:col-span-1">
              <Card className="backdrop-blur-sm border-accent/20 shadow-lg overflow-hidden">
                <CardHeader className="pb-4">
                  <Box className="flex flex-col items-center text-center">
                    <Avatar
                      className="h-24 w-24 mb-4 border-4 border-background shadow-md"
                      sx={{ bgcolor: "primary.main" }}
                    >
                      {(profile.fullName ?? "")
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </Avatar>
                    <Typography variant="h6">{profile.fullName}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {profile.phone}
                    </Typography>
                  </Box>
                </CardHeader>
                <CardContent>
                  <Box className="space-y-1">
                    <Button
                      fullWidth
                      variant={activeTab === "upcoming" ? "contained" : "text"}
                      startIcon={<CalendarIcon />}
                      onClick={() => setActiveTab("upcoming")}
                      className="justify-start"
                    >
                      {language === "en"
                        ? "Upcoming Appointments"
                        : "Lịch Hẹn Sắp Tới"}
                    </Button>
                    <Button
                      fullWidth
                      variant={activeTab === "past" ? "contained" : "text"}
                      startIcon={<HistoryIcon />}
                      onClick={() => setActiveTab("past")}
                      className="justify-start"
                    >
                      {language === "en"
                        ? "Past Appointments"
                        : "Lịch Sử Đặt Lịch"}
                    </Button>
                    <Button
                      fullWidth
                      variant={activeTab === "profile" ? "contained" : "text"}
                      startIcon={<UserIcon />}
                      onClick={() => setActiveTab("profile")}
                      className="justify-start"
                    >
                      {language === "en" ? "Profile" : "Hồ sơ"}
                    </Button>
                    <Button
                      fullWidth
                      variant={activeTab === "payment" ? "contained" : "text"}
                      startIcon={<CreditCardIcon />}
                      onClick={() => setActiveTab("payment")}
                      className="justify-start"
                    >
                      {language === "en"
                        ? "Payment Methods"
                        : "Phương thức thanh toán"}
                    </Button>
                  </Box>
                </CardContent>
                <CardActions className="border-t pt-4">
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<LogOutIcon />}
                    onClick={() => logout()}
                    className="justify-start text-muted-foreground"
                  >
                    {language === "en" ? "Sign Out" : "Đăng xuất"}
                  </Button>
                </CardActions>
              </Card>

              <Card className="mt-6 bg-accent/10 border-accent/20">
                <CardHeader>
                  <Typography variant="h6">
                    {language === "en" ? "Need Help?" : "Cần Trợ Giúp?"}
                  </Typography>
                </CardHeader>
                <CardContent>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    className="mb-4"
                  >
                    {language === "en"
                      ? "Contact our support team for assistance with your bookings or account."
                      : "Liên hệ với đội ngũ hỗ trợ của chúng tôi để được trợ giúp về đặt lịch hoặc tài khoản."}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    component={Link}
                    href="/contact"
                  >
                    {language === "en" ? "Contact Support" : "Liên Hệ Hỗ Trợ"}
                  </Button>
                </CardContent>
              </Card>
            </Box>

            {/* Main Content */}
            <Box className="lg:col-span-3 space-y-6">
              <Tabs
                value={activeTab}
                onChange={(_, newValue) => setActiveTab(newValue)}
                className="w-full"
              >
                <Tab
                  label={language === "en" ? "Upcoming" : "Sắp tới"}
                  value="upcoming"
                />
                <Tab
                  label={language === "en" ? "Past" : "Đã qua"}
                  value="past"
                />
                <Tab
                  label={language === "en" ? "Profile" : "Hồ sơ"}
                  value="profile"
                />
                <Tab
                  label={language === "en" ? "Payment" : "Thanh toán"}
                  value="payment"
                />
              </Tabs>

              {/* Upcoming Appointments */}
              {activeTab === "upcoming" && (
                <Box className="space-y-4">
                  <Box className="flex justify-between items-center">
                    <Typography variant="h5">
                      {language === "en"
                        ? "Upcoming Appointments"
                        : "Lịch hẹn sắp tới"}
                    </Typography>
                    <Button
                      variant="contained"
                      component={Link}
                      href="/booking"
                      className="shadow-md hover:shadow-lg transition-all"
                    >
                      {language === "en"
                        ? "Book New Appointment"
                        : "Đặt lịch mới"}
                    </Button>
                  </Box>

                  {filteredAppointments.length > 0 ? (
                    <Box className="space-y-4">
                      {filteredAppointments.map((appointment) => (
                        <Fragment key={appointment.id}>
                          <BookingCard
                            appointment={appointment}
                            handleCancelAppointment={handleCancelAppointment}
                          />
                        </Fragment>
                      ))}
                    </Box>
                  ) : (
                    <Card className="bg-muted/30 border-dashed border-2 border-muted">
                      <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                        <CalendarIcon className="h-12 w-12 text-muted-foreground mb-4" />
                        <Typography color="text.secondary" className="mb-2">
                          {language === "en"
                            ? "You don't have any upcoming appointments"
                            : "Bạn không có lịch hẹn sắp tới nào"}
                        </Typography>
                        <Button
                          variant="contained"
                          size="large"
                          component={Link}
                          href="/booking"
                          className="mt-4 shadow-md hover:shadow-lg transition-all"
                        >
                          {language === "en"
                            ? "Book an Appointment"
                            : "Đặt lịch hẹn"}
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </Box>
              )}

              {/* Past Appointments */}
              {activeTab === "past" && (
                <Box className="space-y-4">
                  <Typography variant="h5">
                    {language === "en"
                      ? "Past Appointments"
                      : "Lịch sử đặt lịch"}
                  </Typography>

                  {filteredAppointments.length > 0 ? (
                    <Box className="space-y-4">
                      {filteredAppointments.map((appointment) => (
                        <Fragment key={appointment.id}>
                          <BookingCard
                            appointment={appointment}
                            handleCancelAppointment={handleCancelAppointment}
                          />
                        </Fragment>
                      ))}
                    </Box>
                  ) : (
                    <Card className="bg-muted/30 border-dashed border-2 border-muted">
                      <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                        <HistoryIcon className="h-12 w-12 text-muted-foreground mb-4" />
                        <Typography color="text.secondary">
                          {language === "en"
                            ? "You don't have any past appointments"
                            : "Bạn không có lịch sử đặt lịch nào"}
                        </Typography>
                      </CardContent>
                    </Card>
                  )}
                </Box>
              )}

              {/* Profile */}
              {activeTab === "profile" && (
                <Box className="space-y-6">
                  <Card className="backdrop-blur-sm border-accent/10 shadow-sm">
                    <CardHeader
                      className="flex flex-row items-center justify-between bg-gradient-to-r from-accent/5 to-transparent"
                      title={
                        <Typography variant="h6">
                          {language === "en"
                            ? "Personal Information"
                            : "Thông tin cá nhân"}
                        </Typography>
                      }
                      subheader={
                        <Typography variant="body2" color="text.secondary">
                          {language === "en"
                            ? "Update your personal information"
                            : "Cập nhật thông tin cá nhân của bạn"}
                        </Typography>
                      }
                      action={
                        <IconButton
                          onClick={() => setIsEditing(!isEditing)}
                          size="small"
                        >
                          {isEditing ? (
                            language === "en" ? (
                              "Cancel"
                            ) : (
                              "Hủy"
                            )
                          ) : (
                            <EditIcon />
                          )}
                        </IconButton>
                      }
                    />
                    <CardContent className="space-y-4 pt-4">
                      {isEditing ? (
                        <Box className="space-y-4">
                          <Box className="grid gap-4">
                            <TextField
                              fullWidth
                              label={
                                language === "en" ? "Full Name" : "Họ và tên"
                              }
                              value={editedProfile.fullName}
                              onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                              ) =>
                                setEditedProfile({
                                  ...editedProfile,
                                  fullName: e.target.value,
                                })
                              }
                            />
                            <TextField
                              fullWidth
                              label={
                                language === "en"
                                  ? "Phone Number"
                                  : "Số điện thoại"
                              }
                              type="tel"
                              value={editedProfile.phone}
                              onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                              ) =>
                                setEditedProfile({
                                  ...editedProfile,
                                  phone: e.target.value,
                                })
                              }
                            />
                          </Box>
                          <Button
                            onClick={handleSaveProfile}
                            variant="contained"
                            className="shadow-md"
                          >
                            {language === "en"
                              ? "Save Changes"
                              : "Lưu thay đổi"}
                          </Button>
                        </Box>
                      ) : (
                        <Box className="space-y-4">
                          <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Box className="p-4 rounded-lg bg-muted/20">
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                className="mb-1"
                              >
                                {language === "en" ? "Full Name" : "Họ và tên"}
                              </Typography>
                              <Typography variant="body1">
                                {profile.fullName}
                              </Typography>
                            </Box>
                            <Box className="p-4 rounded-lg bg-muted/20">
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                className="mb-1"
                              >
                                {language === "en"
                                  ? "Phone Number"
                                  : "Số điện thoại"}
                              </Typography>
                              <Typography variant="body1">
                                {profile.phone}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      )}
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm border-accent/10 shadow-sm">
                    <CardHeader
                      title={
                        <Typography variant="h6">
                          {language === "en"
                            ? "Notification Preferences"
                            : "Tùy chọn thông báo"}
                        </Typography>
                      }
                      subheader={
                        <Typography variant="body2" color="text.secondary">
                          {language === "en"
                            ? "Manage how you receive notifications"
                            : "Quản lý cách bạn nhận thông báo"}
                        </Typography>
                      }
                    />
                    <CardContent>
                      <Box className="space-y-4">
                        <Box className="flex items-center justify-between">
                          <Box>
                            <Typography variant="body1" className="font-medium">
                              {language === "en"
                                ? "Email Notifications"
                                : "Thông báo qua email"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {language === "en"
                                ? "Receive booking confirmations and reminders"
                                : "Nhận xác nhận đặt lịch và nhắc nhở"}
                            </Typography>
                          </Box>
                          <Switch color="primary" />
                        </Box>

                        <Box className="flex items-center justify-between">
                          <Box>
                            <Typography variant="body1" className="font-medium">
                              {language === "en"
                                ? "SMS Notifications"
                                : "Thông báo qua SMS"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {language === "en"
                                ? "Receive text message reminders"
                                : "Nhận tin nhắn nhắc nhở"}
                            </Typography>
                          </Box>
                          <Switch color="primary" />
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              )}

              {/* Payment Methods */}
              {activeTab === "payment" && (
                <Box className="space-y-6">
                  <Card className="backdrop-blur-sm border-accent/10 shadow-sm">
                    <CardHeader
                      title={
                        <Typography variant="h6">
                          {language === "en"
                            ? "Payment Methods"
                            : "Phương thức thanh toán"}
                        </Typography>
                      }
                      subheader={
                        <Typography variant="body2" color="text.secondary">
                          {language === "en"
                            ? "Manage your payment methods"
                            : "Quản lý phương thức thanh toán của bạn"}
                        </Typography>
                      }
                    />
                    <CardContent className="space-y-4">
                      <Box className="rounded-lg border p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
                        <Box className="flex items-start justify-between">
                          <Box className="flex items-center space-x-3">
                            <Box className="flex h-10 w-14 items-center justify-center rounded-md border bg-background">
                              <CreditCardIcon className="h-5 w-5 text-primary" />
                            </Box>
                            <Box>
                              <Typography
                                variant="body2"
                                className="font-medium"
                              >
                                {language === "en"
                                  ? "Cash Payment"
                                  : "Thanh toán tiền mặt"}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {language === "en"
                                  ? "Pay at the salon"
                                  : "Thanh toán tại salon"}
                              </Typography>
                            </Box>
                          </Box>
                          <Chip
                            label={language === "en" ? "Default" : "Mặc định"}
                            color="primary"
                            size="small"
                          />
                        </Box>
                      </Box>

                      <Button
                        variant="outlined"
                        fullWidth
                        startIcon={<CreditCardIcon />}
                        className="group hover:border-primary/50 transition-colors"
                      >
                        {language === "en"
                          ? "Add payment method"
                          : "Thêm phương thức thanh toán"}
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm border-accent/10 shadow-sm">
                    <CardHeader
                      title={
                        <Typography variant="h6">
                          {language === "en"
                            ? "Payment History"
                            : "Lịch sử thanh toán"}
                        </Typography>
                      }
                    />
                    <CardContent>
                      <Box className="space-y-4">
                        {filteredAppointments
                          .filter((app) => app.status === "completed")
                          .map((appointment) => (
                            <Box
                              key={appointment.id}
                              className="flex justify-between items-center p-3 rounded-lg bg-muted/10 hover:bg-muted/20 transition-colors"
                            >
                              <Box>
                                <Typography
                                  variant="body1"
                                  className="font-medium"
                                >
                                  {formatDate(appointment.date, language)}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {appointment.services
                                    .map((s) => s.name[language])
                                    .join(", ")}
                                </Typography>
                              </Box>
                              <Typography
                                variant="body1"
                                className="font-medium"
                              >
                                {formatCurrency(appointment.totalPrice)}
                              </Typography>
                            </Box>
                          ))}

                        {filteredAppointments.filter(
                          (app) => app.status === "completed"
                        ).length === 0 && (
                          <Box className="text-center py-6">
                            <Typography color="text.secondary">
                              {language === "en"
                                ? "No payment history available"
                                : "Không có lịch sử thanh toán"}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </main>
    </Box>
  );
}
