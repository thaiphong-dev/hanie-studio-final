/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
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
  Skeleton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import {
  Person as UserIcon,
  Logout as LogOutIcon,
  Event as CalendarIcon,
  History as HistoryIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  LocalOffer as VoucherIcon,
  TrendingUp as PointsIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import { formatCurrency } from "@/lib/utils";
import { useLogout } from "@/hooks/useAuth";
import { useAuth } from "@/stores/authStore";
import Link from "next/link";
import { formatDate } from "@/components/utils/dateFornat";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useUserAppointments } from "@/hooks/useUserAppointments";
import { useUserPoints } from "@/hooks/useUserPoints";
import { useUserVouchers } from "@/hooks/useUserVouchers";
import UserAppointmentCard from "@/components/user-appointment-card";
import { useRouter } from "next/router";

export default function MyAccountPage() {
  const { language } = useStore();
  const { user } = useAuth();
  const router = useRouter();
  const { mutateAsync: logout } = useLogout();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [isEditing, setIsEditing] = useState(false);

  // Hooks for data fetching
  const { profile, isLoading: profileLoading, updateProfile, isUpdating } = useUserProfile();
  const { upcomingAppointments, pastAppointments, isLoading: appointmentsLoading } = useUserAppointments();
  const { pointsHistory, isLoading: pointsLoading } = useUserPoints();
  const { vouchers: activeVouchers, isLoading: vouchersLoading } = useUserVouchers('active');

  // Form state for profile editing
  const [editedProfile, setEditedProfile] = useState({
    full_name: "",
    address: "",
  });

  useEffect(() => {
    if (profile) {
      setEditedProfile({
        full_name: profile.full_name || "",
        address: profile.address || "",
      });
    }
  }, [profile]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const handleSaveProfile = () => {
    updateProfile(editedProfile, {
      onSuccess: () => {
        setIsEditing(false);
      },
    });
  };

  const handleCancelEdit = () => {
    setEditedProfile({
      full_name: profile?.full_name || "",
      address: profile?.address || "",
    });
    setIsEditing(false);
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const handleCancelAppointment = (appointmentId: string) => {
    // TODO: Implement cancel appointment functionality
    console.log("Cancel appointment:", appointmentId);
  };

  if (!user) {
    return null;
  }

  const getDisplayName = () => {
    return profile?.full_name || user.phone || "User";
  };

  const getInitials = () => {
    const name = getDisplayName();
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Box className="flex flex-col min-h-screen">
      <main className="flex-grow pt-24 bg-background text-foreground">
        <Box className="container-custom py-16">
          <Typography variant="h4" className="mb-10 font-bold">
            {language === "en" ? "My Account" : "Tài Khoản Của Tôi"}
          </Typography>

          <Box className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <Box className="lg:col-span-1">
              <Card className="backdrop-blur-sm border-accent/20 shadow-lg overflow-hidden">
                <CardHeader className="pb-4">
                  <Box className="flex flex-col items-center text-center">
                    {profileLoading ? (
                      <Skeleton variant="circular" width={96} height={96} />
                    ) : (
                      <Avatar
                        className="h-24 w-24 mb-4 border-4 border-background shadow-md"
                        sx={{ bgcolor: "primary.main" }}
                      >
                        {getInitials()}
                      </Avatar>
                    )}
                    
                    {profileLoading ? (
                      <Skeleton variant="text" width={150} height={32} />
                    ) : (
                      <Typography variant="h6" className="font-semibold">
                        {getDisplayName()}
                      </Typography>
                    )}
                    
                    {profileLoading ? (
                      <Skeleton variant="text" width={120} height={20} />
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        {profile?.phone}
                      </Typography>
                    )}

                    {/* Points Display */}
                    {!profileLoading && profile?.points !== undefined && (
                      <Box className="flex items-center gap-2 mt-3 p-2 bg-accent/10 rounded-lg">
                        <PointsIcon className="text-accent" fontSize="small" />
                        <Typography variant="body2" className="font-medium">
                          {profile.points} {language === "en" ? "Points" : "Điểm"}
                        </Typography>
                      </Box>
                    )}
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
                      variant={activeTab === "points" ? "contained" : "text"}
                      startIcon={<PointsIcon />}
                      onClick={() => setActiveTab("points")}
                      className="justify-start"
                    >
                      {language === "en" ? "Points & Rewards" : "Điểm & Thưởng"}
                    </Button>
                    <Button
                      fullWidth
                      variant={activeTab === "vouchers" ? "contained" : "text"}
                      startIcon={<VoucherIcon />}
                      onClick={() => setActiveTab("vouchers")}
                      className="justify-start"
                    >
                      {language === "en" ? "Vouchers" : "Mã giảm giá"}
                    </Button>
                  </Box>
                </CardContent>
                
                <CardActions className="border-t pt-4">
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<LogOutIcon />}
                    onClick={handleLogout}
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
                  label={language === "en" ? "Points" : "Điểm"}
                  value="points"
                />
                <Tab
                  label={language === "en" ? "Vouchers" : "Mã giảm giá"}
                  value="vouchers"
                />
              </Tabs>

              {/* Upcoming Appointments */}
              {activeTab === "upcoming" && (
                <Box className="space-y-4">
                  <Box className="flex justify-between items-center">
                    <Typography variant="h5" className="font-bold">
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

                  {appointmentsLoading ? (
                    <Box className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <Skeleton key={i} variant="rectangular" height={200} />
                      ))}
                    </Box>
                  ) : upcomingAppointments.length > 0 ? (
                    <Box className="space-y-4">
                      {upcomingAppointments.map((appointment) => (
                        <UserAppointmentCard
                          key={appointment.appointment_id}
                          appointment={appointment}
                          onCancel={handleCancelAppointment}
                        />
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
                  <Typography variant="h5" className="font-bold">
                    {language === "en"
                      ? "Past Appointments"
                      : "Lịch sử đặt lịch"}
                  </Typography>

                  {appointmentsLoading ? (
                    <Box className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <Skeleton key={i} variant="rectangular" height={200} />
                      ))}
                    </Box>
                  ) : pastAppointments.length > 0 ? (
                    <Box className="space-y-4">
                      {pastAppointments.map((appointment) => (
                        <UserAppointmentCard
                          key={appointment.appointment_id}
                          appointment={appointment}
                        />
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
                        <Typography variant="h6" className="font-bold">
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
                        <Box className="flex gap-2">
                          {isEditing ? (
                            <>
                              <IconButton
                                onClick={handleSaveProfile}
                                disabled={isUpdating}
                                color="primary"
                                size="small"
                              >
                                <SaveIcon />
                              </IconButton>
                              <IconButton
                                onClick={handleCancelEdit}
                                disabled={isUpdating}
                                size="small"
                              >
                                <CancelIcon />
                              </IconButton>
                            </>
                          ) : (
                            <IconButton
                              onClick={() => setIsEditing(true)}
                              size="small"
                            >
                              <EditIcon />
                            </IconButton>
                          )}
                        </Box>
                      }
                    />
                    <CardContent className="space-y-4 pt-4">
                      {profileLoading ? (
                        <Box className="space-y-4">
                          <Skeleton variant="rectangular" height={56} />
                          <Skeleton variant="rectangular" height={56} />
                        </Box>
                      ) : isEditing ? (
                        <Box className="space-y-4">
                          <TextField
                            fullWidth
                            label={
                              language === "en" ? "Full Name" : "Họ và tên"
                            }
                            value={editedProfile.full_name}
                            onChange={(e) =>
                              setEditedProfile({
                                ...editedProfile,
                                full_name: e.target.value,
                              })
                            }
                          />
                          <TextField
                            fullWidth
                            label={
                              language === "en"
                                ? "Address"
                                : "Địa chỉ"
                            }
                            value={editedProfile.address}
                            onChange={(e) =>
                              setEditedProfile({
                                ...editedProfile,
                                address: e.target.value,
                              })
                            }
                            multiline
                            rows={3}
                          />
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
                              <Typography variant="body1" className="font-medium">
                                {profile?.full_name || language === "en" ? "Not provided" : "Chưa cung cấp"}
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
                              <Typography variant="body1" className="font-medium">
                                {profile?.phone}
                              </Typography>
                            </Box>
                          </Box>
                          <Box className="p-4 rounded-lg bg-muted/20">
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              className="mb-1"
                            >
                              {language === "en" ? "Address" : "Địa chỉ"}
                            </Typography>
                            <Typography variant="body1" className="font-medium">
                              {profile?.address || language === "en" ? "Not provided" : "Chưa cung cấp"}
                            </Typography>
                          </Box>
                        </Box>
                      )}
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm border-accent/10 shadow-sm">
                    <CardHeader
                      title={
                        <Typography variant="h6" className="font-bold">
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

              {/* Points & Rewards */}
              {activeTab === "points" && (
                <Box className="space-y-6">
                  <Card className="backdrop-blur-sm border-accent/10 shadow-sm">
                    <CardHeader
                      title={
                        <Typography variant="h6" className="font-bold">
                          {language === "en" ? "Points & Rewards" : "Điểm & Thưởng"}
                        </Typography>
                      }
                      subheader={
                        <Typography variant="body2" color="text.secondary">
                          {language === "en"
                            ? "Track your loyalty points and rewards"
                            : "Theo dõi điểm tích lũy và phần thưởng của bạn"}
                        </Typography>
                      }
                    />
                    <CardContent>
                      <Box className="text-center py-6">
                        <Box className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-full mb-4">
                          <PointsIcon className="text-accent text-3xl" />
                        </Box>
                        <Typography variant="h4" className="font-bold mb-2">
                          {profile?.points || 0}
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                          {language === "en" ? "Total Points" : "Tổng điểm"}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm border-accent/10 shadow-sm">
                    <CardHeader
                      title={
                        <Typography variant="h6" className="font-bold">
                          {language === "en" ? "Points History" : "Lịch sử điểm"}
                        </Typography>
                      }
                    />
                    <CardContent>
                      {pointsLoading ? (
                        <Box className="space-y-2">
                          {[1, 2, 3].map((i) => (
                            <Skeleton key={i} variant="rectangular" height={60} />
                          ))}
                        </Box>
                      ) : pointsHistory && pointsHistory.length > 0 ? (
                        <List>
                          {pointsHistory.map((point) => (
                            <ListItem key={point.id} className="border-b border-muted/20">
                              <ListItemIcon>
                                {point.change_amount > 0 ? (
                                  <CheckIcon className="text-success" />
                                ) : (
                                  <WarningIcon className="text-warning" />
                                )}
                              </ListItemIcon>
                              <ListItemText
                                primary={point.reason}
                                secondary={formatDate(point.created_at, language)}
                              />
                              <Typography
                                variant="body1"
                                className={`font-bold ${
                                  point.change_amount > 0 ? 'text-success' : 'text-warning'
                                }`}
                              >
                                {point.change_amount > 0 ? '+' : ''}{point.change_amount}
                              </Typography>
                            </ListItem>
                          ))}
                        </List>
                      ) : (
                        <Box className="text-center py-6">
                          <Typography color="text.secondary">
                            {language === "en"
                              ? "No points history available"
                              : "Không có lịch sử điểm"}
                          </Typography>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Box>
              )}

              {/* Vouchers */}
              {activeTab === "vouchers" && (
                <Box className="space-y-6">
                  <Card className="backdrop-blur-sm border-accent/10 shadow-sm">
                    <CardHeader
                      title={
                        <Typography variant="h6" className="font-bold">
                          {language === "en" ? "Active Vouchers" : "Mã giảm giá hiện có"}
                        </Typography>
                      }
                      subheader={
                        <Typography variant="body2" color="text.secondary">
                          {language === "en"
                            ? "Your available discount vouchers"
                            : "Các mã giảm giá có sẵn của bạn"}
                        </Typography>
                      }
                    />
                    <CardContent>
                      {vouchersLoading ? (
                        <Box className="space-y-4">
                          {[1, 2, 3].map((i) => (
                            <Skeleton key={i} variant="rectangular" height={120} />
                          ))}
                        </Box>
                      ) : activeVouchers && activeVouchers.length > 0 ? (
                        <Box className="space-y-4">
                          {activeVouchers.map((voucher) => (
                            <Card key={voucher.id} className="border-accent/20">
                              <CardContent className="p-4">
                                <Box className="flex justify-between items-start mb-3">
                                  <Box>
                                    <Typography variant="h6" className="font-bold">
                                      {voucher.code}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                      {voucher.description}
                                    </Typography>
                                  </Box>
                                  <Chip
                                    label={language === "en" ? "Active" : "Hiệu lực"}
                                    color="success"
                                    size="small"
                                  />
                                </Box>
                                <Box className="space-y-2">
                                  <Typography variant="body2">
                                    {language === "en" ? "Discount" : "Giảm giá"}: {voucher.discount_amount > 0 
                                      ? formatCurrency(voucher.discount_amount)
                                      : `${voucher.discount_percent}%`
                                    }
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {language === "en" ? "Min. spend" : "Chi tiêu tối thiểu"}: {formatCurrency(voucher.min_spend)}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {language === "en" ? "Valid until" : "Hiệu lực đến"}: {formatDate(voucher.valid_to, language)}
                                  </Typography>
                                </Box>
                              </CardContent>
                            </Card>
                          ))}
                        </Box>
                      ) : (
                        <Box className="text-center py-6">
                          <VoucherIcon className="h-12 w-12 text-muted-foreground mb-4 mx-auto" />
                          <Typography color="text.secondary">
                            {language === "en"
                              ? "No active vouchers available"
                              : "Không có mã giảm giá hiện có"}
                          </Typography>
                        </Box>
                      )}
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
