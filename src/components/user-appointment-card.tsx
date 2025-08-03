import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import {
  Event as CalendarIcon,
  AccessTime as TimeIcon,
  Category as CategoryIcon,
  Info as InfoIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import { formatDate } from "@/components/utils/dateFornat";
import { formatCurrency } from "@/lib/utils";

interface UserAppointmentCardProps {
  appointment: {
    appointment_id: string;
    status_id: number;
    status_name: string;
    slot_time: string;
    category_name: {
      en: string;
      vi: string;
    };
    slot_status: string;
    created_at: string;
  };
  onCancel?: (appointmentId: string) => void;
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'confirmed':
      return 'success';
    case 'pending':
      return 'warning';
    case 'completed':
      return 'info';
    case 'cancelled':
      return 'error';
    default:
      return 'default';
  }
};

const getStatusText = (status: string, language: 'en' | 'vi') => {
  const statusMap = {
    confirmed: { en: 'Confirmed', vi: 'Đã xác nhận' },
    pending: { en: 'Pending', vi: 'Chờ xác nhận' },
    completed: { en: 'Completed', vi: 'Hoàn thành' },
    cancelled: { en: 'Cancelled', vi: 'Đã hủy' },
  };
  
  return statusMap[status.toLowerCase() as keyof typeof statusMap]?.[language] || status;
};

export default function UserAppointmentCard({ appointment, onCancel }: UserAppointmentCardProps) {
  const { language } = useStore();
  const [showDetails, setShowDetails] = useState(false);

  const isUpcoming = ['pending', 'confirmed'].includes(appointment.status_name.toLowerCase());
  const canCancel = isUpcoming && appointment.status_name.toLowerCase() !== 'cancelled';

  const handleCancel = () => {
    if (onCancel) {
      onCancel(appointment.appointment_id);
    }
  };

  return (
    <>
      <Card className="backdrop-blur-sm border-accent/10 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="p-6">
          <Box className="flex justify-between items-start mb-4">
            <Box className="flex items-center gap-3">
              <Box className="p-2 bg-accent/10 rounded-lg">
                <CalendarIcon className="text-accent" />
              </Box>
              <Box>
                <Typography variant="h6" className="font-semibold">
                  {formatDate(appointment.slot_time, language)}
                </Typography>
                <Typography variant="body2" color="text.secondary" className="flex items-center gap-1">
                  <TimeIcon fontSize="small" />
                  {new Date(appointment.slot_time).toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </Typography>
              </Box>
            </Box>
            <Chip
              label={getStatusText(appointment.status_name, language)}
              color={getStatusColor(appointment.status_name) as any}
              size="small"
              className="font-medium"
            />
          </Box>

          <Box className="space-y-3">
            <Box className="flex items-center gap-2 p-3 bg-muted/20 rounded-lg">
              <CategoryIcon className="text-accent" fontSize="small" />
              <Typography variant="body1" className="font-medium">
                {appointment.category_name[language]}
              </Typography>
            </Box>

            <Box className="flex items-center justify-between">
              <Typography variant="body2" color="text.secondary">
                {language === 'en' ? 'Booking ID' : 'Mã đặt lịch'}: {appointment.appointment_id.slice(0, 8)}
              </Typography>
              <IconButton
                size="small"
                onClick={() => setShowDetails(true)}
                className="text-accent hover:bg-accent/10"
              >
                <InfoIcon fontSize="small" />
              </IconButton>
            </Box>

            {canCancel && (
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={handleCancel}
                className="w-full"
              >
                {language === 'en' ? 'Cancel Appointment' : 'Hủy lịch hẹn'}
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Details Dialog */}
      <Dialog
        open={showDetails}
        onClose={() => setShowDetails(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle className="flex justify-between items-center">
          <Typography variant="h6">
            {language === 'en' ? 'Appointment Details' : 'Chi tiết lịch hẹn'}
          </Typography>
          <IconButton onClick={() => setShowDetails(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box className="space-y-4">
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                {language === 'en' ? 'Booking ID' : 'Mã đặt lịch'}
              </Typography>
              <Typography variant="body1" className="font-mono">
                {appointment.appointment_id}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                {language === 'en' ? 'Service' : 'Dịch vụ'}
              </Typography>
              <Typography variant="body1">
                {appointment.category_name[language]}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                {language === 'en' ? 'Date & Time' : 'Ngày & Giờ'}
              </Typography>
              <Typography variant="body1">
                {formatDate(appointment.slot_time, language)} - {new Date(appointment.slot_time).toLocaleTimeString('vi-VN', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                {language === 'en' ? 'Status' : 'Trạng thái'}
              </Typography>
              <Chip
                label={getStatusText(appointment.status_name, language)}
                color={getStatusColor(appointment.status_name) as any}
                size="small"
              />
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                {language === 'en' ? 'Booked on' : 'Đặt lịch lúc'}
              </Typography>
              <Typography variant="body1">
                {formatDate(appointment.created_at, language)}
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDetails(false)}>
            {language === 'en' ? 'Close' : 'Đóng'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
} 