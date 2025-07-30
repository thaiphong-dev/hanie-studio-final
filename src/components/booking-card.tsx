import {
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Typography,
  IconButton,
  Button,
  Chip,
} from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";

import Link from "next/link";
import { formatCurrency, formatDuration } from "@/lib/utils";
import { formatDate } from "./utils/dateFornat";
import { getStatusIcon } from "./utils/getStatusIcon";
import { useStore } from "@/stores/useStore";

interface BookingCardProps {
  appointment: {
    id: string;
    date: string;
    time: string;
    services: {
      id: string;
      name: { [key: string]: string };
      price: { min: number };
      duration: number;
    }[];
    totalPrice: number;
    totalDuration: number;
    status: string;
  };
  handleCancelAppointment: (id: string) => void;
}

const BookingCard: React.FC<BookingCardProps> = ({
  appointment,
  handleCancelAppointment,
}) => {
  const { language } = useStore();

  return (
    <Card className="overflow-hidden border border-accent/10 hover:border-accent/30 shadow-sm hover:shadow-md transition-all backdrop-blur-sm">
      <CardHeader
        className="bg-gradient-to-r from-accent/5 to-transparent pb-2"
        title={
          <div className="flex justify-between items-start">
            <div>
              <Typography
                variant="h6"
                className="flex items-center gap-2 text-lg"
              >
                <CalendarTodayIcon fontSize="small" className="text-accent" />
                {formatDate(appointment.date, language)}
                <span className="ml-2 text-sm font-medium">
                  {appointment.time}
                </span>
              </Typography>
              <Typography
                variant="body2"
                className="mt-1 flex items-center text-muted-foreground"
              >
                <AccessTimeIcon className="h-3 w-3 mr-1" fontSize="inherit" />
                {formatDuration(appointment.totalDuration, language)}
              </Typography>
            </div>
            <div className="flex items-center gap-2">
              <Chip
                variant="outlined"
                label={
                  <span className="flex items-center gap-1 text-xs font-medium">
                    {getStatusIcon(appointment.status)}
                    {appointment.status === "confirmed"
                      ? language === "en"
                        ? "Confirmed"
                        : "Đã xác nhận"
                      : language === "en"
                      ? "Pending"
                      : "Đang chờ"}
                  </span>
                }
              />
              {(appointment.status === "pending" ||
                appointment.status === "confirmed") && (
                <IconButton
                  onClick={() => handleCancelAppointment(appointment.id)}
                  className="text-destructive hover:text-destructive/90"
                  size="small"
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </div>
          </div>
        }
      />
      <CardContent className="pt-4">
        <div className="space-y-2">
          {appointment.services.map((service) => (
            <div
              key={service.id}
              className="flex justify-between text-sm p-2 rounded-md bg-muted/30"
            >
              <span className="font-medium">{service.name[language]}</span>
              <span>{formatCurrency(service.price.min)}</span>
            </div>
          ))}
          <div className="flex justify-between pt-2 border-t font-medium">
            <span>{language === "en" ? "Total" : "Tổng cộng"}</span>
            <span className="text-accent">
              {formatCurrency(appointment.totalPrice)}
            </span>
          </div>
        </div>
      </CardContent>
      <CardActions className="flex justify-between pt-0 text-sm">
        <div className="text-muted-foreground">
          {language === "en" ? "Booking ID: " : "Mã đặt lịch: "}
          <span className="font-mono">{appointment.id}</span>
        </div>
        {appointment.status === "confirmed" && (
          <Button
            variant="outlined"
            size="small"
            className="gap-1"
            component={Link}
            href={`/booking/reschedule/${appointment.id}`}
          >
            {language === "en" ? "Reschedule" : "Đổi lịch"}
            <ChevronRightIcon fontSize="small" />
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default BookingCard;
