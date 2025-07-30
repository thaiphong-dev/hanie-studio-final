import { useState } from "react";
import {
  Card,
  CardContent,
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
  Box,
} from "@mui/material";
import {
  Search,
  MoreHoriz,
  Edit,
  Delete,
  Add,
  AccessTime,
  Filter,
  Cancel,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import Link from "next/link";
import { eyelashServices } from "@/data/eyelash-services";
import { nailServices } from "@/data/nail-services";
import { eyebrowServices } from "@/data/eyebrow-services";
import { formatCurrency, formatDuration } from "@/lib/utils";

// Combine all services
const allServices = [...eyelashServices, ...nailServices, ...eyebrowServices];

interface Service {
  id: string;
  name: {
    en: string;
    vi: string;
  };
  description: {
    en: string;
    vi: string;
  };
  category: string;
  price: {
    min?: number;
    max?: number;
  };
  duration: number;
  popular?: boolean;
}

// Helper function to format price safely
const formatPrice = (price: { min?: number; max?: number }) => {
  if (price.min === undefined) return "N/A";
  if (price.max === undefined) return formatCurrency(price.min);
  return `${formatCurrency(price.min)} - ${formatCurrency(price.max)}`;
};

export default function ServicesPage() {
  const { language } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [services, setServices] = useState<Service[]>(allServices);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Filter services based on search and category
  const filteredServices = services.filter((service) => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      service.name.en.toLowerCase().includes(searchLower) ||
      service.name.vi.toLowerCase().includes(searchLower) ||
      service.description.en.toLowerCase().includes(searchLower) ||
      service.description.vi.toLowerCase().includes(searchLower);

    const matchesCategory =
      !selectedCategory || service.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Get category badge
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "eyelash":
        return (
          <Chip
            label={language === "en" ? "Eyelash" : "Nối Mi"}
            sx={{ bgcolor: "pink.500", color: "white" }}
          />
        );
      case "nails":
        return (
          <Chip
            label={language === "en" ? "Nails" : "Móng"}
            sx={{ bgcolor: "blue.500", color: "white" }}
          />
        );
      case "eyebrow":
        return (
          <Chip
            label={language === "en" ? "Eyebrow" : "Chân Mày"}
            sx={{ bgcolor: "purple.500", color: "white" }}
          />
        );
      default:
        return null;
    }
  };

  // Handle service deletion
  const handleDeleteService = () => {
    if (!selectedService) return;

    setServices((prev) =>
      prev.filter((service) => service.id !== selectedService.id)
    );
    setIsDeleteDialogOpen(false);
  };

  return (
    <Box className="space-y-6">
      <Box className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <Box>
          <Typography variant="h4" className="font-bold tracking-tight">
            {language === "en" ? "Services" : "Dịch Vụ"}
          </Typography>
          <Typography color="text.secondary">
            {language === "en"
              ? "Manage your service offerings"
              : "Quản lý các dịch vụ của bạn"}
          </Typography>
        </Box>
        <Box className="flex items-center gap-2">
          <Button
            variant="outlined"
            component={Link}
            href="/admin/services/categories"
          >
            <Filter className="mr-2 h-4 w-4" />
            {language === "en" ? "Categories" : "Danh Mục"}
          </Button>
          <Button
            variant="contained"
            component={Link}
            href="/admin/services/new"
          >
            <Add className="mr-2 h-4 w-4" />
            {language === "en" ? "Add Service" : "Thêm Dịch Vụ"}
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
                language === "en" ? "Search services..." : "Tìm kiếm dịch vụ..."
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

          <IconButton onClick={handleMenuClick}>
            <Filter />
          </IconButton>

          <IconButton
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory(null);
            }}
          >
            <Cancel />
          </IconButton>
        </Box>

        <Box className="flex items-center gap-2">
          <Button
            variant="outlined"
            size="small"
            onClick={() => setSelectedCategory(null)}
          >
            {language === "en" ? "All" : "Tất Cả"} ({services.length})
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => setSelectedCategory("eyelash")}
            sx={{
              bgcolor:
                selectedCategory === "eyelash" ? "pink.100" : "transparent",
            }}
          >
            {language === "en" ? "Eyelash" : "Nối Mi"} (
            {services.filter((s) => s.category === "eyelash").length})
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => setSelectedCategory("nails")}
            sx={{
              bgcolor:
                selectedCategory === "nails" ? "blue.100" : "transparent",
            }}
          >
            {language === "en" ? "Nails" : "Móng"} (
            {services.filter((s) => s.category === "nails").length})
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => setSelectedCategory("eyebrow")}
            sx={{
              bgcolor:
                selectedCategory === "eyebrow" ? "purple.100" : "transparent",
            }}
          >
            {language === "en" ? "Eyebrow" : "Chân Mày"} (
            {services.filter((s) => s.category === "eyebrow").length})
          </Button>
        </Box>
      </Box>

      <Card>
        <CardContent className="p-0">
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    {language === "en" ? "Service Name" : "Tên Dịch Vụ"}
                  </TableCell>
                  <TableCell>
                    {language === "en" ? "Category" : "Danh Mục"}
                  </TableCell>
                  <TableCell>{language === "en" ? "Price" : "Giá"}</TableCell>
                  <TableCell>
                    {language === "en" ? "Duration" : "Thời Gian"}
                  </TableCell>
                  <TableCell>
                    {language === "en" ? "Popular" : "Phổ Biến"}
                  </TableCell>
                  <TableCell align="right">
                    {language === "en" ? "Actions" : "Hành Động"}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredServices.length > 0 ? (
                  filteredServices.map((service) => (
                    <TableRow key={service.id}>
                      <TableCell>
                        <Box>
                          <Typography variant="subtitle2">
                            {service.name[language]}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            className="truncate max-w-[300px]"
                          >
                            {service.description[language]}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {getCategoryBadge(service.category)}
                      </TableCell>
                      <TableCell>{formatPrice(service.price)}</TableCell>
                      <TableCell>
                        <Box className="flex items-center">
                          <AccessTime className="h-3 w-3 mr-1 text-muted-foreground" />
                          {formatDuration(service.duration, language)}
                        </Box>
                      </TableCell>
                      <TableCell>
                        {service.popular ? (
                          <Chip
                            label={language === "en" ? "Yes" : "Có"}
                            color="success"
                          />
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            {language === "en" ? "No" : "Không"}
                          </Typography>
                        )}
                      </TableCell>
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
                              setSelectedService(service);
                              setIsViewDialogOpen(true);
                              handleMenuClose();
                            }}
                          >
                            {language === "en"
                              ? "View Details"
                              : "Xem Chi Tiết"}
                          </MenuItem>
                          <MenuItem
                            component={Link}
                            href={`/admin/services/edit/${service.id}`}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            {language === "en" ? "Edit" : "Chỉnh Sửa"}
                          </MenuItem>
                          <MenuItem
                            onClick={() => {
                              setSelectedService(service);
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
                      colSpan={6}
                      align="center"
                      className="py-6 text-muted-foreground"
                    >
                      {language === "en"
                        ? "No services found"
                        : "Không tìm thấy dịch vụ nào"}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* View Service Dialog */}
      <Dialog
        open={isViewDialogOpen}
        onClose={() => setIsViewDialogOpen(false)}
      >
        <DialogTitle>
          <Typography variant="h6">
            {selectedService?.name[language]}
          </Typography>
          <Typography variant="subtitle2" color="text.secondary">
            {getCategoryBadge(selectedService?.category || "")}
          </Typography>
        </DialogTitle>
        <DialogContent>
          {selectedService && (
            <Box className="space-y-4">
              <Box>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  className="mb-1"
                >
                  {language === "en" ? "Description" : "Mô Tả"}
                </Typography>
                <Typography variant="body2">
                  {selectedService.description[language]}
                </Typography>
              </Box>

              <Box className="grid grid-cols-2 gap-4">
                <Box>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    className="mb-1"
                  >
                    {language === "en" ? "Price" : "Giá"}
                  </Typography>
                  <Typography variant="subtitle2">
                    {formatPrice(selectedService.price)}
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    className="mb-1"
                  >
                    {language === "en" ? "Duration" : "Thời Gian"}
                  </Typography>
                  <Typography variant="subtitle2" className="flex items-center">
                    <AccessTime className="h-4 w-4 mr-1" />
                    {formatDuration(selectedService.duration, language)}
                  </Typography>
                </Box>
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  className="mb-1"
                >
                  {language === "en" ? "Featured Service" : "Dịch Vụ Nổi Bật"}
                </Typography>
                <Typography>
                  {selectedService.popular
                    ? language === "en"
                      ? "Yes"
                      : "Có"
                    : language === "en"
                    ? "No"
                    : "Không"}
                </Typography>
              </Box>

              <Box className="grid grid-cols-2 gap-4">
                <Box>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    className="mb-1"
                  >
                    {language === "en" ? "English Name" : "Tên Tiếng Anh"}
                  </Typography>
                  <Typography>{selectedService.name.en}</Typography>
                </Box>
                <Box>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    className="mb-1"
                  >
                    {language === "en" ? "Vietnamese Name" : "Tên Tiếng Việt"}
                  </Typography>
                  <Typography>{selectedService.name.vi}</Typography>
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsViewDialogOpen(false)}>
            {language === "en" ? "Close" : "Đóng"}
          </Button>
          {selectedService && (
            <Button
              variant="contained"
              component={Link}
              href={`/admin/services/edit/${selectedService.id}`}
            >
              <Edit className="mr-2 h-4 w-4" />
              {language === "en" ? "Edit" : "Chỉnh Sửa"}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
      >
        <DialogTitle>
          <Typography variant="h6" color="error">
            {language === "en" ? "Delete Service" : "Xóa Dịch Vụ"}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {language === "en"
              ? "Are you sure you want to delete this service? This action cannot be undone."
              : "Bạn có chắc chắn muốn xóa dịch vụ này không? Hành động này không thể hoàn tác."}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDeleteDialogOpen(false)}>
            {language === "en" ? "Cancel" : "Hủy"}
          </Button>
          <Button color="error" onClick={handleDeleteService}>
            {language === "en" ? "Delete" : "Xóa"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
