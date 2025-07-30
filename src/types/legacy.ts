// Legacy types for backward compatibility
// These types are used by existing code and will be gradually migrated

export type ServiceCategory = "eyelash" | "nails" | "eyebrow";

export interface LegacyService {
  id: string;
  name: {
    vi: string;
    en: string;
  };
  description: {
    vi: string;
    en: string;
  };
  price: {
    min?: number;
    max?: number;
  };
  image?: string;
  duration: number; // in minutes
  category: ServiceCategory;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: {
    vi: string;
    en: string;
  };
  service: {
    vi: string;
    en: string;
  };
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: {
    vi: string;
    en: string;
  };
  bio: {
    vi: string;
    en: string;
  };
  image: string;
  specialties: {
    vi: string[];
    en: string[];
  };
}

export interface GalleryItem {
  id: string;
  image: string;
  category: ServiceCategory;
  title: {
    vi: string;
    en: string;
  };
}

export type LegacyAppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface LegacyAppointment {
  id: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  serviceCategories: ServiceCategory[];
  serviceId?: string;
  notes?: string;
  status: LegacyAppointmentStatus;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  appointments: LegacyAppointment[];
  createdAt: Date;
}

export interface LegacyChatSession {
  id: string;
  userId: string;
  userName: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Message {
  id: string;
  sessionId: string;
  sender: 'user' | 'hanie';
  content: string;
  timestamp: string;
  imageUrl?: string;
} 