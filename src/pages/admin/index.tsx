import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Tabs,
  Tab,
  Box,
  IconButton,
} from "@mui/material";
import {
  ArrowUpward,
  ArrowDownward,
  Star,
  StarBorder,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

// Chart component (simplified for demo)
function Chart({
  data,
  color = "#e48f99",
}: {
  data: number[];
  color?: string;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;

  return (
    <Box className="w-full h-16 flex items-end gap-1">
      {data.map((value, i) => {
        const height = range === 0 ? 50 : ((value - min) / range) * 100;
        return (
          <Box
            key={i}
            className="flex-1 rounded-sm transition-all hover:opacity-80"
            sx={{
              height: `${Math.max(10, height)}%`,
              backgroundColor: color,
              opacity: 0.7 + height / 200,
            }}
          />
        );
      })}
    </Box>
  );
}

export default function AdminDashboard() {
  const { language } = useStore();
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(true);

  // Mock data
  const stats = {
    totalAppointments: 128,
    appointmentsChange: 12,
    totalCustomers: 87,
    customersChange: 8,
    totalRevenue: 24500000,
    revenueChange: 15,
    averageRating: 4.8,
    ratingChange: 0.2,
  };

  const recentAppointments = [
    {
      id: "1",
      customer: "Hanie Nguyen",
      service: "Anime Foxy",
      date: "2025-04-10",
      time: "14:00",
      status: "confirmed",
    },
    {
      id: "2",
      customer: "Trang Pham",
      service: "Gel Nail Extensions",
      date: "2025-04-09",
      time: "10:30",
      status: "completed",
    },
    {
      id: "3",
      customer: "Minh Tran",
      service: "Ombre Brows",
      date: "2025-04-11",
      time: "16:00",
      status: "pending",
    },
    {
      id: "4",
      customer: "Hoa Le",
      service: "Classic Lashes",
      date: "2025-04-12",
      time: "11:00",
      status: "confirmed",
    },
    {
      id: "5",
      customer: "Anh Dang",
      service: "Nail Art",
      date: "2025-04-08",
      time: "15:30",
      status: "cancelled",
    },
  ];

  const popularServices = [
    { name: "Anime Foxy", count: 42, revenue: 12600000 },
    { name: "Gel Nail Extensions", count: 38, revenue: 4560000 },
    { name: "Ombre Brows", count: 24, revenue: 43200000 },
    { name: "Classic Lashes", count: 22, revenue: 4400000 },
    { name: "Volume Lashes", count: 18, revenue: 5400000 },
  ];

  // Chart data
  const revenueData = [12, 18, 15, 22, 30, 28, 35, 42, 38, 40, 48, 50];
  const appointmentsData = [28, 32, 25, 30, 35, 40, 38, 45, 50, 48, 52, 55];
  const customersData = [15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 42];

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "completed":
        return "bg-blue-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "en" ? "en-US" : "vi-VN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Box className="space-y-6">
      <Box className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <Box>
          <Typography variant="h4" className="font-bold tracking-tight">
            {language === "en" ? "Dashboard" : "Tổng quan"}
          </Typography>
          <Typography color="text.secondary">
            {language === "en"
              ? "Welcome back to your admin dashboard"
              : "Chào mừng quay lại trang quản trị"}
          </Typography>
        </Box>
        <Box className="flex items-center gap-2">
          <Button variant="outlined" component={Link} href="/admin/settings">
            {language === "en" ? "Settings" : "Cài đặt"}
          </Button>
          <Button
            variant="contained"
            component={Link}
            href="/admin/appointments/new"
          >
            {language === "en" ? "New Appointment" : "Lịch hẹn mới"}
          </Button>
        </Box>
      </Box>

      <Tabs
        value={activeTab}
        onChange={(_, newValue) => setActiveTab(newValue)}
        className="mb-6"
      >
        <Tab
          label={language === "en" ? "Overview" : "Tổng quan"}
          value="overview"
        />
        <Tab
          label={language === "en" ? "Analytics" : "Phân tích"}
          value="analytics"
        />
      </Tabs>

      {activeTab === "overview" && (
        <Box className="space-y-6">
          {/* Stats Cards */}
          <Box className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Appointments */}
            <Card className="overflow-hidden">
              <CardContent className="pb-2">
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  className="mb-2"
                >
                  {language === "en"
                    ? "Total Appointments"
                    : "Tổng số lịch hẹn"}
                </Typography>
                <Box className="flex justify-between items-center">
                  <Typography variant="h4" className="font-bold">
                    {isLoading ? "..." : stats.totalAppointments}
                  </Typography>
                  <Box
                    className={`flex items-center text-xs font-medium ${
                      stats.appointmentsChange >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {stats.appointmentsChange >= 0 ? (
                      <ArrowUpward className="mr-1 h-3 w-3" />
                    ) : (
                      <ArrowDownward className="mr-1 h-3 w-3" />
                    )}
                    {stats.appointmentsChange}%
                  </Box>
                </Box>
                <Box className="h-10 mt-4">
                  {!isLoading && (
                    <Chart data={appointmentsData} color="#e48f99" />
                  )}
                </Box>
              </CardContent>
            </Card>

            {/* Customers */}
            <Card className="overflow-hidden">
              <CardContent className="pb-2">
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  className="mb-2"
                >
                  {language === "en" ? "Total Customers" : "Tổng số khách hàng"}
                </Typography>
                <Box className="flex justify-between items-center">
                  <Typography variant="h4" className="font-bold">
                    {isLoading ? "..." : stats.totalCustomers}
                  </Typography>
                  <Box
                    className={`flex items-center text-xs font-medium ${
                      stats.customersChange >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {stats.customersChange >= 0 ? (
                      <ArrowUpward className="mr-1 h-3 w-3" />
                    ) : (
                      <ArrowDownward className="mr-1 h-3 w-3" />
                    )}
                    {stats.customersChange}%
                  </Box>
                </Box>
                <Box className="h-10 mt-4">
                  {!isLoading && <Chart data={customersData} color="#94a3b8" />}
                </Box>
              </CardContent>
            </Card>

            {/* Revenue */}
            <Card className="overflow-hidden">
              <CardContent className="pb-2">
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  className="mb-2"
                >
                  {language === "en" ? "Total Revenue" : "Tổng doanh thu"}
                </Typography>
                <Box className="flex justify-between items-center">
                  <Typography variant="h4" className="font-bold">
                    {isLoading ? "..." : formatCurrency(stats.totalRevenue)}
                  </Typography>
                  <Box
                    className={`flex items-center text-xs font-medium ${
                      stats.revenueChange >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {stats.revenueChange >= 0 ? (
                      <ArrowUpward className="mr-1 h-3 w-3" />
                    ) : (
                      <ArrowDownward className="mr-1 h-3 w-3" />
                    )}
                    {stats.revenueChange}%
                  </Box>
                </Box>
                <Box className="h-10 mt-4">
                  {!isLoading && <Chart data={revenueData} color="#10b981" />}
                </Box>
              </CardContent>
            </Card>

            {/* Rating */}
            <Card className="overflow-hidden">
              <CardContent className="pb-2">
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  className="mb-2"
                >
                  {language === "en" ? "Average Rating" : "Đánh giá trung bình"}
                </Typography>
                <Box className="flex justify-between items-center">
                  <Typography variant="h4" className="font-bold">
                    {isLoading ? "..." : stats.averageRating}
                  </Typography>
                  <Box
                    className={`flex items-center text-xs font-medium ${
                      stats.ratingChange >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {stats.ratingChange >= 0 ? (
                      <ArrowUpward className="mr-1 h-3 w-3" />
                    ) : (
                      <ArrowDownward className="mr-1 h-3 w-3" />
                    )}
                    {stats.ratingChange}
                  </Box>
                </Box>
                <Box className="flex items-center gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <IconButton
                      key={i}
                      size="small"
                      sx={{
                        color:
                          i < Math.floor(stats.averageRating)
                            ? "#e48f99"
                            : "#e2e8f0",
                      }}
                    >
                      {i < Math.floor(stats.averageRating) ? (
                        <Star fontSize="small" />
                      ) : (
                        <StarBorder fontSize="small" />
                      )}
                    </IconButton>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Box>

          {/* Recent Appointments */}
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en" ? "Recent Appointments" : "Lịch hẹn gần đây"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "You have 128 total appointments this month"
                  : "Bạn có 128 lịch hẹn trong tháng này"}
              </Typography>
              <Box className="space-y-8">
                {recentAppointments.map((appointment) => (
                  <Box key={appointment.id} className="flex items-center">
                    <Box className="flex-1 space-y-1">
                      <Typography variant="subtitle2">
                        {appointment.customer}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {appointment.service}
                      </Typography>
                    </Box>
                    <Box className="flex items-center gap-2">
                      <Box className="text-right">
                        <Typography variant="subtitle2">
                          {formatDate(appointment.date)}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {appointment.time}
                        </Typography>
                      </Box>
                      <Box
                        className={`w-3 h-3 rounded-full ${getStatusColor(
                          appointment.status
                        )}`}
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
              <Box className="mt-6 text-center">
                <Button
                  variant="outlined"
                  component={Link}
                  href="/admin/appointments"
                >
                  {language === "en"
                    ? "View all appointments"
                    : "Xem tất cả lịch hẹn"}
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Popular Services */}
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en" ? "Popular Services" : "Dịch vụ phổ biến"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "Top performing services by bookings"
                  : "Dịch vụ được đặt nhiều nhất"}
              </Typography>
              <Box className="space-y-8">
                {popularServices.map((service) => (
                  <Box key={service.name} className="flex items-center">
                    <Box className="flex-1 space-y-1">
                      <Typography variant="subtitle2">
                        {service.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {service.count}{" "}
                        {language === "en" ? "bookings" : "lượt đặt"}
                      </Typography>
                    </Box>
                    <Typography variant="subtitle2">
                      {formatCurrency(service.revenue)}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Box className="mt-6 text-center">
                <Button
                  variant="outlined"
                  component={Link}
                  href="/admin/services"
                >
                  {language === "en"
                    ? "View all services"
                    : "Xem tất cả dịch vụ"}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}

      {activeTab === "analytics" && (
        <Box className="space-y-6">
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-2">
                {language === "en"
                  ? "Revenue Analytics"
                  : "Phân tích doanh thu"}
              </Typography>
              <Typography color="text.secondary" className="mb-4">
                {language === "en"
                  ? "Monthly revenue for the current year"
                  : "Doanh thu hàng tháng trong năm hiện tại"}
              </Typography>
              <Box className="h-[300px] flex items-end">
                {!isLoading && (
                  <Box className="w-full grid grid-cols-12 gap-2 items-end">
                    {revenueData.map((value, i) => {
                      const height = (value / Math.max(...revenueData)) * 100;
                      const months =
                        language === "en"
                          ? [
                              "Jan",
                              "Feb",
                              "Mar",
                              "Apr",
                              "May",
                              "Jun",
                              "Jul",
                              "Aug",
                              "Sep",
                              "Oct",
                              "Nov",
                              "Dec",
                            ]
                          : [
                              "T1",
                              "T2",
                              "T3",
                              "T4",
                              "T5",
                              "T6",
                              "T7",
                              "T8",
                              "T9",
                              "T10",
                              "T11",
                              "T12",
                            ];

                      return (
                        <Box key={i} className="flex flex-col items-center">
                          <Box
                            className="w-full rounded-t-sm bg-accent hover:bg-accent/90 transition-all"
                            sx={{ height: `${Math.max(10, height * 2)}px` }}
                          />
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            className="mt-2"
                          >
                            {months[i]}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>

          <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent>
                <Typography variant="h6" className="mb-4">
                  {language === "en"
                    ? "Appointments by Service"
                    : "Lịch hẹn theo dịch vụ"}
                </Typography>
                <Box className="h-[200px] flex items-center justify-center">
                  <Typography color="text.secondary">
                    {language === "en"
                      ? "Detailed charts will be available here"
                      : "Biểu đồ chi tiết sẽ có tại đây"}
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="h6" className="mb-4">
                  {language === "en"
                    ? "Customer Growth"
                    : "Tăng trưởng khách hàng"}
                </Typography>
                <Box className="h-[200px] flex items-center justify-center">
                  <Typography color="text.secondary">
                    {language === "en"
                      ? "Detailed charts will be available here"
                      : "Biểu đồ chi tiết sẽ có tại đây"}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      )}
    </Box>
  );
}
