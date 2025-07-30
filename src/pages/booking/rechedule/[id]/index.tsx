import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import {
  Button,
  Typography,
  Box,
  Grid,
  Paper,
  InputLabel,
  Alert,
  CircularProgress,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  CheckCircle,
  AccessTime,
  CalendarMonth,
  ArrowBack,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import { formatCurrency, formatDuration } from "@/lib/utils";
import Link from "next/link";
import { useSnackbar } from "notistack";

interface Service {
  id: string;
  name: { en: string; vi: string };
  price: number;
  duration: number;
}

interface Appointment {
  id: string;
  date: string;
  time: string;
  services: Service[];
  totalPrice: number;
  totalDuration: number;
  status: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
}

export default function ReschedulePage() {
  const params = useParams();
  const appointmentId = params?.id as string;
  const [isLoading, setIsLoading] = useState(true);
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [newDate, setNewDate] = useState<Date | null>(null);
  const [newTime, setNewTime] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const stepsRef = useRef<HTMLDivElement>(null);
  const { language } = useStore();
  const { enqueueSnackbar } = useSnackbar();
  const timeSlots = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
  ];

  useEffect(() => {
    if (!appointmentId) return;
    
    const fetchAppointment = async () => {
      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const mockAppointment: Appointment = {
          id: appointmentId,
          date: "2025-04-10",
          time: "14:00",
          services: [
            {
              id: "eyelash",
              name: { en: "Eyelash Extensions", vi: "Nối Mi" },
              price: 200000,
              duration: 90,
            },
            {
              id: "nails",
              name: { en: "Nail Services", vi: "Dịch Vụ Móng" },
              price: 90000,
              duration: 45,
            },
          ],
          totalPrice: 290000,
          totalDuration: 135,
          status: "confirmed",
          customer: {
            name: "Hanie Nguyen",
            email: "user@haniestudio.com",
            phone: "0967123456",
          },
        };
        setAppointment(mockAppointment);
        setNewDate(new Date(mockAppointment.date));
      } catch {
        enqueueSnackbar(
          language === "en"
            ? "Failed to load appointment details"
            : "Không thể tải thông tin lịch hẹn",
          { variant: "error" }
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchAppointment();
  }, [appointmentId, language, enqueueSnackbar]);

  const disabledDays = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today || date.getDay() === 0;
  };

  const handleReschedule = async () => {
    if (!newDate || !newTime) return;
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccess(true);
      enqueueSnackbar(
        language === "en"
          ? "Your appointment has been successfully rescheduled"
          : "Lịch hẹn của bạn đã được đổi thành công",
        { variant: "success" }
      );
    } catch {
      enqueueSnackbar(
        language === "en"
          ? "Failed to reschedule appointment"
          : "Không thể đổi lịch hẹn",
        { variant: "error" }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle case when appointmentId is not available (during static generation)
  if (!appointmentId) {
    return (
      <Box className="flex flex-col min-h-screen">
        <main className="flex-grow pt-24 bg-background text-foreground">
          <Box className="container-custom py-20">
            <Box className="max-w-md mx-auto text-center">
              <CircularProgress color="primary" />
            </Box>
          </Box>
        </main>
      </Box>
    );
  }

  if (success) {
    return (
      <Box className="flex flex-col min-h-screen">
        <main className="flex-grow pt-24 bg-background text-foreground">
          <Box className="container-custom py-20">
            <Box className="max-w-md mx-auto text-center">
              <Box className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle color="success" sx={{ fontSize: 40 }} />
              </Box>
              <Typography variant="h4" className="mb-4 text-accent">
                {language === "en"
                  ? "Appointment Rescheduled"
                  : "Đã Đổi Lịch Hẹn"}
              </Typography>
              <Typography className="body-base text-muted-foreground mb-8">
                {language === "en"
                  ? "Your appointment has been successfully rescheduled. We look forward to seeing you!"
                  : "Lịch hẹn của bạn đã được đổi thành công. Chúng tôi mong được gặp bạn!"}
              </Typography>
              <Box className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  component={Link}
                  href="/me"
                >
                  {language === "en"
                    ? "View My Bookings"
                    : "Xem Lịch Đặt Của Tôi"}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  href="/"
                >
                  {language === "en" ? "Return to Home" : "Quay Về Trang Chủ"}
                </Button>
              </Box>
            </Box>
          </Box>
        </main>
      </Box>
    );
  }

  return (
    <Box className="flex flex-col min-h-screen">
      <main className="flex-grow pt-24 bg-background text-foreground">
        <Box className="container-custom py-16">
          <Box className="max-w-3xl mx-auto">
            <Box className="mb-8">
              <Button
                variant="text"
                size="small"
                component={Link}
                href="/me"
                className="mb-4"
              >
                <ArrowBack sx={{ mr: 1, fontSize: 18 }} />
                {language === "en"
                  ? "Back to My Account"
                  : "Quay Lại Tài Khoản"}
              </Button>
              <Typography variant="h4" className="mb-2">
                {language === "en" ? "Reschedule Appointment" : "Đổi Lịch Hẹn"}
              </Typography>
              <Typography className="text-muted-foreground">
                {language === "en"
                  ? "Select a new date and time for your appointment"
                  : "Chọn ngày và giờ mới cho lịch hẹn của bạn"}
              </Typography>
            </Box>
            {isLoading ? (
              <Box className="flex justify-center py-12">
                <CircularProgress color="primary" />
              </Box>
            ) : appointment ? (
              <Box className="space-y-8" ref={stepsRef}>
                {/* Current Appointment Details */}
                <Paper
                  elevation={1}
                  className="bg-muted/30 rounded-lg p-6 border "
                >
                  <Typography variant="h6" className="mb-4">
                    {language === "en"
                      ? "Current Appointment"
                      : "Lịch Hẹn Hiện Tại"}
                  </Typography>
                  <Grid container spacing={2} className="mb-4">
                    <Grid item xs={12} md={4}>
                      <Typography className="text-sm text-muted-foreground mb-1">
                        {language === "en" ? "Date" : "Ngày"}
                      </Typography>
                      <Typography className="font-medium flex items-center">
                        <CalendarMonth sx={{ fontSize: 16, mr: 1 }} />
                        {new Date(appointment.date).toLocaleDateString(
                          language === "en" ? "en-US" : "vi-VN",
                          {
                            weekday: "short",
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography className="text-sm text-muted-foreground mb-1">
                        {language === "en" ? "Time" : "Giờ"}
                      </Typography>
                      <Typography className="font-medium flex items-center">
                        <AccessTime sx={{ fontSize: 16, mr: 1 }} />
                        {appointment.time}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography className="text-sm text-muted-foreground mb-1">
                        {language === "en" ? "Duration" : "Thời gian"}
                      </Typography>
                      <Typography className="font-medium">
                        {formatDuration(appointment.totalDuration, language)}
                      </Typography>
                    </Grid>
                  </Grid>
                  <Box>
                    <Typography className="text-sm text-muted-foreground mb-2">
                      {language === "en" ? "Services" : "Dịch vụ"}
                    </Typography>
                    <Box className="space-y-2">
                      {appointment.services.map((service) => (
                        <Box
                          key={service.id}
                          className="flex justify-between py-1 border-b /50 last:border-0"
                        >
                          <Typography>{service.name[language]}</Typography>
                          <Typography>
                            {formatCurrency(service.price)}
                          </Typography>
                        </Box>
                      ))}
                      <Box className="flex justify-between pt-2 font-medium">
                        <Typography>
                          {language === "en" ? "Total" : "Tổng cộng"}
                        </Typography>
                        <Typography>
                          {formatCurrency(appointment.totalPrice)}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Paper>
                {/* New Date and Time Selection */}
                <Paper
                  elevation={1}
                  className="bg-white rounded-lg p-6 border  shadow-sm"
                >
                  <Typography variant="h6" className="mb-6">
                    {language === "en"
                      ? "Select New Date & Time"
                      : "Chọn Ngày & Giờ Mới"}
                  </Typography>
                  <Grid container spacing={4} className="mb-8">
                    <Grid item xs={12} md={6}>
                      <InputLabel className="mb-2 block">
                        {language === "en" ? "New Date" : "Ngày Mới"}
                      </InputLabel>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          value={newDate}
                          onChange={(date) => setNewDate(date)}
                          disablePast
                          shouldDisableDate={disabledDays}
                          slotProps={{
                            textField: { fullWidth: true, variant: "outlined" },
                          }}
                        />
                      </LocalizationProvider>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <InputLabel className="mb-2 block">
                        {language === "en" ? "New Time" : "Giờ Mới"}
                      </InputLabel>
                      <Grid container spacing={1}>
                        {timeSlots.map((time) => (
                          <Grid item xs={4} key={time}>
                            <Button
                              type="button"
                              variant={
                                newTime === time ? "contained" : "outlined"
                              }
                              color={newTime === time ? "primary" : "inherit"}
                              onClick={() => setNewTime(time)}
                              fullWidth
                            >
                              {time}
                            </Button>
                          </Grid>
                        ))}
                      </Grid>
                    </Grid>
                  </Grid>
                  <Box className="flex justify-end">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleReschedule}
                      disabled={!newDate || !newTime || isSubmitting}
                    >
                      {isSubmitting
                        ? language === "en"
                          ? "Rescheduling..."
                          : "Đang Đổi Lịch..."
                        : language === "en"
                        ? "Confirm Reschedule"
                        : "Xác Nhận Đổi Lịch"}
                    </Button>
                  </Box>
                </Paper>
                {/* Reschedule Policy */}
                <Alert
                  severity="info"
                  className="bg-accent/5 rounded-lg p-4 border border-accent/20"
                >
                  <Typography variant="subtitle1" className="font-medium mb-2">
                    {language === "en"
                      ? "Rescheduling Policy"
                      : "Chính Sách Đổi Lịch"}
                  </Typography>
                  <Typography className="text-sm text-muted-foreground">
                    {language === "en"
                      ? "You can reschedule your appointment up to 24 hours before the scheduled time. For any changes within 24 hours, please contact us directly."
                      : "Bạn có thể đổi lịch hẹn của mình tối đa 24 giờ trước thời gian đã đặt. Đối với bất kỳ thay đổi nào trong vòng 24 giờ, vui lòng liên hệ trực tiếp với chúng tôi."}
                  </Typography>
                </Alert>
              </Box>
            ) : (
              <Box className="text-center py-12">
                <Typography className="text-muted-foreground">
                  {language === "en"
                    ? "Appointment not found"
                    : "Không tìm thấy lịch hẹn"}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  className="mt-4"
                  component={Link}
                  href="/me"
                >
                  {language === "en"
                    ? "Back to My Account"
                    : "Quay Lại Tài Khoản"}
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </main>
    </Box>
  );
}

// Static generation functions to prevent build errors
export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking',
  };
}

export async function getStaticProps() {
  return {
    props: {},
  };
}
