// Base types
export interface BaseEntity {
  id: string;
  created_at: string;
}

export interface BaseEntityWithUpdate extends BaseEntity {
  updated_at: string;
}

// Base types for entities with numeric IDs
export interface BaseEntityWithNumericId {
  id: number;
  created_at: string;
}

export interface BaseEntityWithNumericIdAndUpdate extends BaseEntityWithNumericId {
  updated_at: string;
}

// User and Authentication
export interface User extends BaseEntityWithUpdate {
  phone: string;
  password_hash: string;
  role_id: number | null;
  points: number;
  is_active: boolean;
}

export interface Profile extends BaseEntityWithUpdate {
  id: string; // References users.id
  full_name: string | null;
  address: string | null;
  avatar_url: string | null;
}

export interface Role extends BaseEntityWithNumericId {
  name: string;
  description: string | null;
}

export interface RefreshToken extends BaseEntityWithNumericId {
  user_id: string;
  token: string;
  expires_at: string;
  revoked: boolean;
}

// Categories and Services
export interface Category extends BaseEntity {
  code: string;
  name: Record<string, string>; // JSONB for multilingual support
}

export interface Service extends BaseEntity {
  code: string;
  name: Record<string, string>; // JSONB for multilingual support
  description: Record<string, string>; // JSONB for multilingual support
  price_min: number;
  price_max: number | null;
  duration: number;
  image: string | null;
  popular: boolean;
  category_id: string;
  is_active: boolean;
}

// Appointments and Booking
export interface AppointmentStatus extends BaseEntityWithNumericId {
  status_code: string;
  status_name: string;
}

export interface BookingGroup extends BaseEntity {
  user_id: string;
}

export interface Appointment extends BaseEntityWithUpdate {
  user_id: string;
  booking_group_id: string | null;
  status_id: number | null;
}

export interface WorkingSession extends BaseEntityWithUpdate {
  start_time: string; // time format
  end_time: string; // time format
  max_bookings: number;
}

export interface AppointmentSlot extends BaseEntityWithUpdate {
  slot_time: string; // timestamp with timezone
  working_session_id: string;
  booked_slots: number;
  max_bookings: number;
}

export interface AppointmentDetail extends BaseEntity {
  appointment_id: string;
  category_id: string;
  slot_id: string;
}

// Chat System
export interface ChatSession extends BaseEntity {
  user_id: string | null;
}

export interface ChatMessage extends BaseEntity {
  session_id: string | null;
  sender: 'user' | 'hanie';
  sender_name: string | null;
  content: string | null;
  image_url: string | null;
  sent_at: string;
}

// Invoicing and Payments
export interface Invoice extends BaseEntityWithUpdate {
  appointment_id: string | null;
  user_id: string | null;
  total_amount: number;
  points_earned: number;
  voucher_id: string | null;
  discount_amount: number;
  status: 'pending' | 'paid' | 'cancelled';
  payment_method: 'cash' | 'bank_transfer' | 'momo' | 'other' | null;
  updated_by: string | null;
  created_by: string | null;
  final_amount: number | null;
}

export interface InvoiceService extends BaseEntity {
  invoice_id: string | null;
  service_id: string | null;
  price: number;
}

// Vouchers and Points
export interface Voucher extends BaseEntityWithUpdate {
  code: string;
  description: string | null;
  discount_percent: number | null;
  discount_amount: number | null;
  min_points_required: number | null;
  valid_from: string | null;
  valid_to: string | null;
  is_active: boolean;
  min_spend: number;
}

export interface UserVoucher extends BaseEntity {
  user_id: string | null;
  voucher_id: string | null;
  is_used: boolean;
  used_at: string | null;
  assigned_at: string;
}

export interface PointLog extends BaseEntity {
  user_id: string | null;
  change_amount: number;
  reason: string | null;
}

// Settings
export interface Setting extends BaseEntityWithUpdate {
  key: string;
  value: Record<string, unknown>; // JSONB
}

// Draft (placeholder table)
export type Draft = BaseEntityWithNumericIdAndUpdate; 