import { useState } from "react";
import { Button } from "@mui/material";
import { TextField } from "@mui/material";
import { FormControlLabel, Checkbox } from "@mui/material";
import { Tabs, Tab, Box } from "@mui/material";
import { Chip } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { Menu, MenuItem, IconButton } from "@mui/material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
} from "@mui/material";
import { useStore } from "@/stores/useStore";
import { formatCurrency, formatDuration } from "@/lib/utils";
import {
  CalendarToday,
  AccessTime,
  Search,
  FilterList,
  MoreHoriz,
  Edit,
  Delete,
  CheckCircle,
  Cancel,
  Add,
  Download,
  Mail,
  Phone,
  Person,
} from "@mui/icons-material";
import Link from "next/link";

// Mock data for appointments
const mockAppointments = [
  {
    id: "APT-001",
    customer: {
      id: "CUST-001",
      name: "Hanie Nguyen",
      email: "user@haniestudio.com",
      phone: "0967123456",
    },
    services: [
      {
        id: "eyelash",
        name: { en: "Eyelash Extensions", vi: "Nối Mi" },
        price: 200000,
        duration: 90,
      },
    ],
    date: "2025-04-10",
    time: "14:00",
    totalPrice: 200000,
    totalDuration: 90,
    status: "confirmed",
    notes: "First-time customer",
  },
  {
    id: "APT-002",
    customer: {
      id: "CUST-002",
      name: "Trang Pham",
      email: "trang@example.com",
      phone: "0967234567",
    },
    services: [
      {
        id: "nails",
        name: { en: "Nail Services", vi: "Dịch Vụ Móng" },
        price: 90000,
        duration: 45,
      },
    ],
    date: "2025-04-11",
    time: "10:30",
    totalPrice: 90000,
    totalDuration: 45,
    status: "pending",
    notes: "",
  },
  {
    id: "APT-003",
    customer: {
      id: "CUST-003",
      name: "Minh Tran",
      email: "minh@example.com",
      phone: "0967345678",
    },
    services: [
      {
        id: "eyebrow",
        name: { en: "Eyebrow Styling", vi: "Tạo Dáng Chân Mày" },
        price: 100000,
        duration: 30,
      },
      {
        id: "nails",
        name: { en: "Nail Services", vi: "Dịch Vụ Móng" },
        price: 90000,
        duration: 45,
      },
    ],
    date: "2025-04-09",
    time: "16:00",
    totalPrice: 190000,
    totalDuration: 75,
    status: "completed",
    notes: "Regular customer, prefers natural styles",
  },
  {
    id: "APT-004",
    customer: {
      id: "CUST-004",
      name: "Hoa Le",
      email: "hoa@example.com",
      phone: "0967456789",
    },
    services: [
      {
        id: "eyelash",
        name: { en: "Eyelash Extensions", vi: "Nối Mi" },
        price: 200000,
        duration: 90,
      },
    ],
    date: "2025-04-08",
    time: "11:00",
    totalPrice: 200000,
    totalDuration: 90,
    status: "cancelled",
    notes: "Cancelled due to illness",
  },
  {
    id: "APT-005",
    customer: {
      id: "CUST-005",
      name: "Anh Dang",
      email: "anh@example.com",
      phone: "0967567890",
    },
    services: [
      {
        id: "eyebrow",
        name: { en: "Eyebrow Styling", vi: "Tạo Dáng Chân Mày" },
        price: 100000,
        duration: 30,
      },
    ],
    date: "2025-04-12",
    time: "15:30",
    totalPrice: 100000,
    totalDuration: 30,
    status: "confirmed",
    notes: "",
  },
];

// Define Appointment type
interface Appointment {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  services: Array<{
    id: string;
    name: { en: string; vi: string };
    duration: number;
    price: number;
  }>;
  date: string;
  time: string;
  totalPrice: number;
  status: string;
  notes?: string;
}

export default function AppointmentsPage() {
  const { language } = useStore();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [appointments, setAppointments] = useState(mockAppointments);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Filter appointments based on search, date, status, and tab
  const filteredAppointments = appointments.filter((appointment) => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      appointment.customer.name.toLowerCase().includes(searchLower) ||
      appointment.customer.email.toLowerCase().includes(searchLower) ||
      appointment.customer.phone.includes(searchQuery) ||
      appointment.id.toLowerCase().includes(searchLower);
    const matchesDate =
      !selectedDate ||
      appointment.date === selectedDate.toISOString().split("T")[0];
    const matchesStatus =
      selectedStatus.length === 0 ||
      selectedStatus.includes(appointment.status);
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "upcoming" &&
        ["confirmed", "pending"].includes(appointment.status)) ||
      (activeTab === "completed" && appointment.status === "completed") ||
      (activeTab === "cancelled" && appointment.status === "cancelled");
    return matchesSearch && matchesDate && matchesStatus && matchesTab;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "en" ? "en-US" : "vi-VN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <Chip
            label={language === "en" ? "Confirmed" : "Đã xác nhận"}
            color="success"
          />
        );
      case "pending":
        return (
          <Chip
            label={language === "en" ? "Pending" : "Đang chờ"}
            color="warning"
          />
        );
      case "completed":
        return (
          <Chip
            label={language === "en" ? "Completed" : "Đã hoàn thành"}
            color="info"
          />
        );
      case "cancelled":
        return (
          <Chip
            label={language === "en" ? "Cancelled" : "Đã hủy"}
            color="error"
          />
        );
      default:
        return null;
    }
  };

  const handleStatusChange = () => {
    if (!selectedAppointment || !newStatus) return;
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === selectedAppointment.id ? { ...apt, status: newStatus } : apt
      )
    );
    setIsStatusDialogOpen(false);
    setNewStatus("");
  };

  const handleDeleteAppointment = () => {
    if (!selectedAppointment) return;
    setAppointments((prev) =>
      prev.filter((apt) => apt.id !== selectedAppointment.id)
    );
    setIsDeleteDialogOpen(false);
  };

  return (
    <div className="space-y-6 h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {language === "en" ? "Appointments" : "Lịch Hẹn"}
          </h1>
          <p className="text-muted-foreground">
            {language === "en"
              ? "Manage and track all customer appointments"
              : "Quản lý và theo dõi tất cả lịch hẹn của khách hàng"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outlined"
            component={Link}
            href="/admin/appointments/calendar"
          >
            <CalendarToday className="mr-2 h-4 w-4" />
            {language === "en" ? "Calendar View" : "Xem Lịch"}
          </Button>
          <Button
            variant="contained"
            component={Link}
            href="/admin/appointments/new"
          >
            <Add className="mr-2 h-4 w-4" />
            {language === "en" ? "New Appointment" : "Lịch Hẹn Mới"}
          </Button>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onChange={(e, newValue) => setActiveTab(newValue)}
      >
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Tab label={language === "en" ? "All" : "Tất cả"} value="all" />
            <Tab
              label={language === "en" ? "Upcoming" : "Sắp tới"}
              value="upcoming"
            />
            <Tab
              label={language === "en" ? "Completed" : "Đã hoàn thành"}
              value="completed"
            />
            <Tab
              label={language === "en" ? "Cancelled" : "Đã hủy"}
              value="cancelled"
            />
          </Box>
        </Box>

        <div className="flex items-center gap-2">
          <TextField
            type="search"
            placeholder={
              language === "en"
                ? "Search appointments..."
                : "Tìm kiếm lịch hẹn..."
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <Search className="mr-2 h-4 w-4" />,
            }}
          />

          <IconButton onClick={handleMenuClick}>
            <FilterList />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem>
              <DatePicker
                value={selectedDate}
                onChange={(newValue) => setSelectedDate(newValue)}
              />
            </MenuItem>
            <MenuItem>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectedStatus.includes("confirmed")}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedStatus((prev) => [...prev, "confirmed"]);
                      } else {
                        setSelectedStatus((prev) =>
                          prev.filter((s) => s !== "confirmed")
                        );
                      }
                    }}
                  />
                }
                label={language === "en" ? "Confirmed" : "Đã xác nhận"}
              />
            </MenuItem>
            <MenuItem>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectedStatus.includes("pending")}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedStatus((prev) => [...prev, "pending"]);
                      } else {
                        setSelectedStatus((prev) =>
                          prev.filter((s) => s !== "pending")
                        );
                      }
                    }}
                  />
                }
                label={language === "en" ? "Pending" : "Đang chờ"}
              />
            </MenuItem>
            <MenuItem>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectedStatus.includes("completed")}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedStatus((prev) => [...prev, "completed"]);
                      } else {
                        setSelectedStatus((prev) =>
                          prev.filter((s) => s !== "completed")
                        );
                      }
                    }}
                  />
                }
                label={language === "en" ? "Completed" : "Đã hoàn thành"}
              />
            </MenuItem>
            <MenuItem>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectedStatus.includes("cancelled")}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedStatus((prev) => [...prev, "cancelled"]);
                      } else {
                        setSelectedStatus((prev) =>
                          prev.filter((s) => s !== "cancelled")
                        );
                      }
                    }}
                  />
                }
                label={language === "en" ? "Cancelled" : "Đã hủy"}
              />
            </MenuItem>
          </Menu>

          <IconButton
            onClick={() => {
              setSearchQuery("");
              setSelectedDate(null);
              setSelectedStatus([]);
            }}
          >
            <Cancel />
          </IconButton>

          <IconButton>
            <Download />
          </IconButton>
        </div>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{language === "en" ? "ID" : "Mã"}</TableCell>
                <TableCell>
                  {language === "en" ? "Customer" : "Khách hàng"}
                </TableCell>
                <TableCell>
                  {language === "en" ? "Services" : "Dịch vụ"}
                </TableCell>
                <TableCell>
                  {language === "en" ? "Date & Time" : "Ngày & Giờ"}
                </TableCell>
                <TableCell>{language === "en" ? "Price" : "Giá"}</TableCell>
                <TableCell>
                  {language === "en" ? "Status" : "Trạng thái"}
                </TableCell>
                <TableCell align="right">
                  {language === "en" ? "Actions" : "Hành động"}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>{appointment.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">
                          {appointment.customer.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {appointment.customer.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {appointment.services.map((service) => (
                        <div key={service.id} className="text-sm">
                          {service.name[language]}
                        </div>
                      ))}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">
                        {formatDate(appointment.date)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {appointment.time}
                      </div>
                    </TableCell>
                    <TableCell>
                      {formatCurrency(appointment.totalPrice)}
                    </TableCell>
                    <TableCell>{getStatusBadge(appointment.status)}</TableCell>
                    <TableCell align="right">
                      <IconButton onClick={handleMenuClick}>
                        <MoreHoriz />
                      </IconButton>
                      <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleMenuClose}
                      >
                        <MenuItem
                          onClick={() => {
                            setSelectedAppointment(appointment);
                            setIsViewDialogOpen(true);
                          }}
                        >
                          <Person className="mr-2 h-4 w-4" />
                          {language === "en" ? "View Details" : "Xem Chi Tiết"}
                        </MenuItem>
                        <MenuItem
                          onClick={() => {
                            setSelectedAppointment(appointment);
                            setIsStatusDialogOpen(true);
                            setNewStatus(appointment.status);
                          }}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          {language === "en"
                            ? "Change Status"
                            : "Đổi Trạng Thái"}
                        </MenuItem>
                        <MenuItem
                          component={Link}
                          href={`/admin/appointments/edit/${appointment.id}`}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          {language === "en" ? "Edit" : "Chỉnh Sửa"}
                        </MenuItem>
                        <MenuItem
                          onClick={() => {
                            setSelectedAppointment(appointment);
                            setIsDeleteDialogOpen(true);
                          }}
                        >
                          <Delete className="mr-2 h-4 w-4" />
                          {language === "en" ? "Delete" : "Xóa"}
                        </MenuItem>
                      </Menu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                    className="py-6 text-muted-foreground"
                  >
                    {language === "en"
                      ? "No appointments found"
                      : "Không tìm thấy lịch hẹn nào"}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Tabs>

      <Dialog
        open={isViewDialogOpen}
        onClose={() => setIsViewDialogOpen(false)}
      >
        <DialogTitle>
          {language === "en" ? "Appointment Details" : "Chi Tiết Lịch Hẹn"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>{selectedAppointment?.id}</DialogContentText>
          {selectedAppointment && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">
                    {language === "en" ? "Date" : "Ngày"}
                  </h4>
                  <p className="font-medium">
                    {formatDate(selectedAppointment.date)}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">
                    {language === "en" ? "Time" : "Giờ"}
                  </h4>
                  <p className="font-medium">{selectedAppointment.time}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-1">
                  {language === "en" ? "Customer" : "Khách hàng"}
                </h4>
                <div className="bg-muted p-3 rounded-md">
                  <p className="font-medium">
                    {selectedAppointment.customer.name}
                  </p>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <Mail className="h-3 w-3 mr-1" />
                    {selectedAppointment.customer.email}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <Phone className="h-3 w-3 mr-1" />
                    {selectedAppointment.customer.phone}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-1">
                  {language === "en" ? "Services" : "Dịch vụ"}
                </h4>
                <div className="space-y-2">
                  {selectedAppointment.services.map(
                    (service: Appointment["services"][0]) => (
                      <div
                        key={service.id}
                        className="flex justify-between py-2 px-3 bg-muted rounded-md"
                      >
                        <div>
                          <p className="font-medium">
                            {service.name[language]}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatDuration(service.duration, language)}
                          </p>
                        </div>
                        <p>{formatCurrency(service.price)}</p>
                      </div>
                    )
                  )}
                  <div className="flex justify-between pt-2 font-medium">
                    <p>{language === "en" ? "Total" : "Tổng cộng"}</p>
                    <p>{formatCurrency(selectedAppointment.totalPrice)}</p>
                  </div>
                </div>
              </div>

              {selectedAppointment.notes && (
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">
                    {language === "en" ? "Notes" : "Ghi chú"}
                  </h4>
                  <p className="text-sm bg-muted p-3 rounded-md">
                    {selectedAppointment.notes}
                  </p>
                </div>
              )}

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-1">
                  {language === "en" ? "Status" : "Trạng thái"}
                </h4>
                <div>{getStatusBadge(selectedAppointment.status)}</div>
              </div>
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsViewDialogOpen(false)}>
            {language === "en" ? "Close" : "Đóng"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={isStatusDialogOpen}
        onClose={() => setIsStatusDialogOpen(false)}
      >
        <DialogTitle>
          {language === "en"
            ? "Change Appointment Status"
            : "Đổi Trạng Thái Lịch Hẹn"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {language === "en"
              ? "Update the status of this appointment"
              : "Cập nhật trạng thái của lịch hẹn này"}
          </DialogContentText>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <label htmlFor="status">
                {language === "en" ? "Status" : "Trạng thái"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant={newStatus === "confirmed" ? "contained" : "outlined"}
                  color="success"
                  onClick={() => setNewStatus("confirmed")}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {language === "en" ? "Confirmed" : "Đã xác nhận"}
                </Button>
                <Button
                  type="button"
                  variant={newStatus === "pending" ? "contained" : "outlined"}
                  color="warning"
                  onClick={() => setNewStatus("pending")}
                >
                  <AccessTime className="mr-2 h-4 w-4" />
                  {language === "en" ? "Pending" : "Đang chờ"}
                </Button>
                <Button
                  type="button"
                  variant={newStatus === "completed" ? "contained" : "outlined"}
                  color="info"
                  onClick={() => setNewStatus("completed")}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {language === "en" ? "Completed" : "Đã hoàn thành"}
                </Button>
                <Button
                  type="button"
                  variant={newStatus === "cancelled" ? "contained" : "outlined"}
                  color="error"
                  onClick={() => setNewStatus("cancelled")}
                >
                  <Cancel className="mr-2 h-4 w-4" />
                  {language === "en" ? "Cancelled" : "Đã hủy"}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsStatusDialogOpen(false)}>
            {language === "en" ? "Cancel" : "Hủy"}
          </Button>
          <Button onClick={handleStatusChange}>
            {language === "en" ? "Save Changes" : "Lưu Thay Đổi"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
      >
        <DialogTitle className="text-red-600">
          {language === "en" ? "Delete Appointment" : "Xóa Lịch Hẹn"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {language === "en"
              ? "Are you sure you want to delete this appointment? This action cannot be undone."
              : "Bạn có chắc chắn muốn xóa lịch hẹn này không? Hành động này không thể hoàn tác."}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDeleteDialogOpen(false)}>
            {language === "en" ? "Cancel" : "Hủy"}
          </Button>
          <Button color="error" onClick={handleDeleteAppointment}>
            {language === "en" ? "Delete" : "Xóa"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
