import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  TextField,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Avatar,
  Box,
} from "@mui/material";
import {
  Search,
  MoreHoriz,
  Edit,
  Delete,
  PersonAdd,
  Download,
  Mail,
  Phone,
  CalendarToday,
  Person,
  Filter,
  Cancel,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import Link from "next/link";

// Mock customer data
const mockCustomers = [
  {
    id: "CUST-001",
    name: "Hanie Nguyen",
    email: "user@haniestudio.com",
    phone: "0967123456",
    totalSpent: 1200000,
    totalVisits: 5,
    lastVisit: "2025-04-01",
    status: "active",
    notes: "Prefers natural-looking lashes",
  },
  {
    id: "CUST-002",
    name: "Trang Pham",
    email: "trang@example.com",
    phone: "0967234567",
    totalSpent: 850000,
    totalVisits: 3,
    lastVisit: "2025-03-15",
    status: "active",
    notes: "Allergic to certain nail products",
  },
  {
    id: "CUST-003",
    name: "Minh Tran",
    email: "minh@example.com",
    phone: "0967345678",
    totalSpent: 2500000,
    totalVisits: 8,
    lastVisit: "2025-04-05",
    status: "vip",
    notes: "Regular customer, prefers appointments on weekends",
  },
  {
    id: "CUST-004",
    name: "Hoa Le",
    email: "hoa@example.com",
    phone: "0967456789",
    totalSpent: 350000,
    totalVisits: 1,
    lastVisit: "2025-02-20",
    status: "inactive",
    notes: "",
  },
  {
    id: "CUST-005",
    name: "Anh Dang",
    email: "anh@example.com",
    phone: "0967567890",
    totalSpent: 1800000,
    totalVisits: 6,
    lastVisit: "2025-03-28",
    status: "active",
    notes: "Prefers afternoon appointments",
  },
];

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalSpent: number;
  totalVisits: number;
  lastVisit: string;
  status: string;
  notes: string;
}

export default function CustomersPage() {
  const { language } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null
  );
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Filter customers based on search
  const filteredCustomers = customers.filter((customer) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      customer.name.toLowerCase().includes(searchLower) ||
      customer.email.toLowerCase().includes(searchLower) ||
      customer.phone.includes(searchQuery) ||
      customer.id.toLowerCase().includes(searchLower)
    );
  });

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "en" ? "en-US" : "vi-VN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Chip
            label={language === "en" ? "Active" : "Hoạt động"}
            color="success"
          />
        );
      case "inactive":
        return (
          <Chip
            label={language === "en" ? "Inactive" : "Không hoạt động"}
            color="default"
          />
        );
      case "vip":
        return <Chip label="VIP" color="secondary" />;
      default:
        return null;
    }
  };

  // Handle customer deletion
  const handleDeleteCustomer = () => {
    if (!selectedCustomer) return;

    setCustomers((prev) =>
      prev.filter((cust) => cust.id !== selectedCustomer.id)
    );
    setIsDeleteDialogOpen(false);
  };

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Box className="space-y-6">
      <Box className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <Box>
          <h1 className="text-3xl font-bold tracking-tight">
            {language === "en" ? "Customers" : "Khách Hàng"}
          </h1>
          <p className="text-muted-foreground">
            {language === "en"
              ? "Manage your customer database"
              : "Quản lý cơ sở dữ liệu khách hàng"}
          </p>
        </Box>
        <Box className="flex items-center gap-2">
          <Button
            variant="outlined"
            component={Link}
            href="/admin/customers/import"
          >
            <Download className="mr-2 h-4 w-4" />
            {language === "en" ? "Import" : "Nhập"}
          </Button>
          <Button
            variant="contained"
            component={Link}
            href="/admin/customers/new"
          >
            <PersonAdd className="mr-2 h-4 w-4" />
            {language === "en" ? "Add Customer" : "Thêm Khách Hàng"}
          </Button>
        </Box>
      </Box>

      <Box className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
        <Box className="flex items-center gap-2">
          <Box className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <TextField
              type="search"
              placeholder={
                language === "en"
                  ? "Search customers..."
                  : "Tìm kiếm khách hàng..."
              }
              className="w-[250px]"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSearchQuery(e.target.value)
              }
              InputProps={{
                startAdornment: <Search className="mr-2 h-4 w-4" />,
              }}
            />
          </Box>

          <IconButton>
            <Filter />
          </IconButton>

          <IconButton onClick={() => setSearchQuery("")}>
            <Cancel />
          </IconButton>
        </Box>

        <Box className="flex items-center gap-2">
          <Button variant="outlined" size="small">
            {language === "en" ? "All Customers" : "Tất Cả Khách Hàng"} (
            {customers.length})
          </Button>
          <Button variant="outlined" size="small">
            {language === "en" ? "Active" : "Hoạt Động"} (
            {customers.filter((c) => c.status === "active").length})
          </Button>
          <Button variant="outlined" size="small">
            VIP ({customers.filter((c) => c.status === "vip").length})
          </Button>
        </Box>
      </Box>

      <Card>
        <CardHeader>
          <Typography variant="h6">
            {language === "en" ? "Customer List" : "Danh Sách Khách Hàng"}
          </Typography>
        </CardHeader>
        <CardContent className="p-0">
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    {language === "en" ? "Customer" : "Khách hàng"}
                  </TableCell>
                  <TableCell>
                    {language === "en" ? "Contact" : "Liên hệ"}
                  </TableCell>
                  <TableCell>
                    {language === "en" ? "Total Spent" : "Tổng chi tiêu"}
                  </TableCell>
                  <TableCell>
                    {language === "en" ? "Visits" : "Lượt ghé"}
                  </TableCell>
                  <TableCell>
                    {language === "en" ? "Last Visit" : "Lần ghé gần nhất"}
                  </TableCell>
                  <TableCell>
                    {language === "en" ? "Status" : "Trạng thái"}
                  </TableCell>
                  <TableCell align="right">
                    {language === "en" ? "Actions" : "Hành động"}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <Box className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            {getInitials(customer.name)}
                          </Avatar>
                          <Box>
                            <div className="font-medium">{customer.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {customer.id}
                            </div>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box className="text-sm">
                          <Box className="flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {customer.email}
                          </Box>
                          <Box className="flex items-center mt-1">
                            <Phone className="h-3 w-3 mr-1" />
                            {customer.phone}
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {formatCurrency(customer.totalSpent)}
                      </TableCell>
                      <TableCell>{customer.totalVisits}</TableCell>
                      <TableCell>{formatDate(customer.lastVisit)}</TableCell>
                      <TableCell>{getStatusBadge(customer.status)}</TableCell>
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
                              setSelectedCustomer(customer);
                              setIsViewDialogOpen(true);
                              handleMenuClose();
                            }}
                          >
                            <Person className="mr-2 h-4 w-4" />
                            {language === "en" ? "View Profile" : "Xem Hồ Sơ"}
                          </MenuItem>
                          <MenuItem
                            component={Link}
                            href={`/admin/customers/edit/${customer.id}`}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            {language === "en" ? "Edit" : "Chỉnh Sửa"}
                          </MenuItem>
                          <MenuItem
                            component={Link}
                            href={`/admin/appointments/new?customer=${customer.id}`}
                          >
                            <CalendarToday className="mr-2 h-4 w-4" />
                            {language === "en"
                              ? "New Appointment"
                              : "Lịch Hẹn Mới"}
                          </MenuItem>
                          <MenuItem
                            onClick={() => {
                              setSelectedCustomer(customer);
                              setIsDeleteDialogOpen(true);
                              handleMenuClose();
                            }}
                            sx={{ color: "error.main" }}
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
                        ? "No customers found"
                        : "Không tìm thấy khách hàng nào"}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* View Customer Dialog */}
      <Dialog
        open={isViewDialogOpen}
        onClose={() => setIsViewDialogOpen(false)}
      >
        <DialogTitle>
          <Typography variant="h6">
            {language === "en" ? "Customer Profile" : "Hồ Sơ Khách Hàng"}
          </Typography>
        </DialogTitle>
        <DialogContent>
          {selectedCustomer && (
            <Box className="space-y-4">
              <Box className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  {getInitials(selectedCustomer.name)}
                </Avatar>
                <Box>
                  <h3 className="text-xl font-semibold">
                    {selectedCustomer.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedCustomer.id}
                  </p>
                  <Box className="mt-1">
                    {getStatusBadge(selectedCustomer.status)}
                  </Box>
                </Box>
              </Box>

              <Box className="grid grid-cols-2 gap-4 bg-muted p-4 rounded-lg">
                <Box>
                  <p className="text-sm text-muted-foreground mb-1">
                    {language === "en" ? "Total Spent" : "Tổng Chi Tiêu"}
                  </p>
                  <p className="font-medium">
                    {formatCurrency(selectedCustomer.totalSpent)}
                  </p>
                </Box>
                <Box>
                  <p className="text-sm text-muted-foreground mb-1">
                    {language === "en"
                      ? "Total Visits"
                      : "Tổng Số Lần Ghé Thăm"}
                  </p>
                  <p className="font-medium">{selectedCustomer.totalVisits}</p>
                </Box>
                <Box>
                  <p className="text-sm text-muted-foreground mb-1">
                    {language === "en" ? "Last Visit" : "Lần Ghé Thăm Gần Nhất"}
                  </p>
                  <p className="font-medium">
                    {formatDate(selectedCustomer.lastVisit)}
                  </p>
                </Box>
                <Box>
                  <p className="text-sm text-muted-foreground mb-1">
                    {language === "en" ? "Phone" : "Điện Thoại"}
                  </p>
                  <p className="font-medium">{selectedCustomer.phone}</p>
                </Box>
                <Box>
                  <p className="text-sm text-muted-foreground mb-1">
                    {language === "en" ? "Email" : "Email"}
                  </p>
                  <p className="font-medium">{selectedCustomer.email}</p>
                </Box>
                <Box>
                  <p className="text-sm text-muted-foreground mb-1">
                    {language === "en" ? "Notes" : "Ghi Chú"}
                  </p>
                  <p className="font-medium">{selectedCustomer.notes}</p>
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsViewDialogOpen(false)}>
            {language === "en" ? "Close" : "Đóng"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Customer Dialog */}
      <Dialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
      >
        <DialogTitle>
          <Typography variant="h6">
            {language === "en" ? "Delete Customer" : "Xóa Khách Hàng"}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {language === "en"
              ? "Are you sure you want to delete this customer? This action cannot be undone."
              : "Bạn có chắc chắn muốn xóa khách hàng này? Hành động này không thể hoàn tác."}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDeleteDialogOpen(false)}>
            {language === "en" ? "Cancel" : "Hủy"}
          </Button>
          <Button color="error" onClick={handleDeleteCustomer}>
            {language === "en" ? "Delete" : "Xóa"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
