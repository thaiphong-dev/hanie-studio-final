import type { 
  User, 
  Profile, 
  Category, 
  Service, 
  Appointment, 
  AppointmentStatus,
  Invoice,
  ChatSession,
  ChatMessage,
  Voucher,
  PointLog
} from './database';

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
  message: string | null;
  status: number;
}

// Common Query Parameters
export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}

export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FilterParams {
  search?: string;
  category_id?: string;
  status?: string;
  date_from?: string;
  date_to?: string;
}

// Auth API Types
export interface LoginRequest {
  phone: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: UserWithProfile;
}

export interface RegisterRequest {
  phone: string;
  password: string;
  full_name: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
}

// Category API Types
export interface GetCategoriesResponse {
  categories: Category[];
}

export interface GetCategoryResponse {
  category: Category;
}

// Service API Types
export interface GetServicesRequest extends FilterParams {
  categoryCode?: string;
}

export interface GetServicesResponse {
  services: Service[];
}

export interface GetServiceResponse {
  service: Service;
}

// Appointment API Types
export interface CreateAppointmentRequest {
  user_id: string;
  services: Array<{
    category_id: string;
    slot_id: string;
  }>;
}

export interface UpdateAppointmentRequest {
  status_id?: number;
  booking_group_id?: string;
}

export interface GetAppointmentsRequest extends FilterParams, PaginationParams {
  user_id?: string;
}

export interface GetAppointmentsResponse {
  appointments: AppointmentWithDetails[];
  total: number;
  page: number;
  limit: number;
}

export interface GetAppointmentResponse {
  appointment: AppointmentWithDetails;
}

// Invoice API Types
export interface CreateInvoiceRequest {
  appointment_id: string;
  user_id: string;
  total_amount: number;
  payment_method?: string;
  voucher_code?: string;
}

export interface UpdateInvoiceRequest {
  status?: 'pending' | 'paid' | 'cancelled';
  payment_method?: string;
  final_amount?: number;
}

export interface GetInvoicesRequest extends FilterParams, PaginationParams {
  user_id?: string;
}

export interface GetInvoicesResponse {
  invoices: InvoiceWithDetails[];
  total: number;
  page: number;
  limit: number;
}

export interface GetInvoiceResponse {
  invoice: InvoiceWithDetails;
}

// Chat API Types
export interface SendMessageRequest {
  session_id: string;
  content: string;
  image_url?: string;
}

export interface GetChatSessionsRequest extends PaginationParams {
  user_id?: string;
}

export interface GetChatSessionsResponse {
  sessions: ChatSessionWithMessages[];
  total: number;
}

export interface GetChatMessagesRequest extends PaginationParams {
  session_id: string;
}

export interface GetChatMessagesResponse {
  messages: ChatMessage[];
  total: number;
}

// Voucher API Types
export interface GetVouchersRequest extends FilterParams, PaginationParams {
  user_id?: string;
  is_used?: boolean;
}

export interface GetVouchersResponse {
  vouchers: Voucher[];
  total: number;
}

export interface ApplyVoucherRequest {
  voucher_code: string;
  invoice_id: string;
}

// Points API Types
export interface GetPointsHistoryRequest extends PaginationParams {
  user_id: string;
}

export interface GetPointsHistoryResponse {
  point_logs: PointLog[];
  total: number;
  current_points: number;
}

// Extended types with relationships
export interface UserWithProfile extends User {
  profile?: Profile;
}

export interface AppointmentWithDetails extends Appointment {
  status?: AppointmentStatus;
  user?: UserWithProfile;
  appointment_details?: AppointmentDetailWithRelations[];
  invoice?: Invoice;
}

export interface AppointmentDetailWithRelations {
  id: string;
  appointment_id: string;
  category_id: string;
  slot_id: string;
  category?: Category;
  slot?: AppointmentSlot;
}

export interface AppointmentSlot {
  id: string;
  slot_time: string;
  working_session_id: string;
  booked_slots: number;
  max_bookings: number;
}

export interface ServiceWithCategory extends Service {
  category?: Category;
}

export interface InvoiceWithDetails extends Invoice {
  appointment?: AppointmentWithDetails;
  user?: UserWithProfile;
  voucher?: Voucher;
  invoice_services?: InvoiceServiceWithService[];
}

export interface InvoiceServiceWithService {
  id: string;
  invoice_id: string | null;
  service_id: string | null;
  price: number;
  service?: Service;
}

export interface ChatSessionWithMessages extends ChatSession {
  user?: UserWithProfile;
  messages?: ChatMessage[];
}

// Utility types
export type Language = 'en' | 'vi';

export interface MultilingualText {
  en: string;
  vi: string;
}

export type AppointmentStatusType = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type PaymentStatusType = 'pending' | 'paid' | 'cancelled';
export type PaymentMethodType = 'cash' | 'bank_transfer' | 'momo' | 'other';
export type ChatSenderType = 'user' | 'hanie'; 