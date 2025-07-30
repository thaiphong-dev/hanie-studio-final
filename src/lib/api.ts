import { QueryClient } from "@tanstack/react-query";
import { eyelashServices } from "@/data/eyelash-services";
import { nailServices } from "@/data/nail-services";
import { eyebrowServices } from "@/data/eyebrow-services";
import { testimonials } from "@/data/testimonials";
import { team } from "@/data/team";
import { gallery } from "@/data/gallery";
import type {
  Service,
  ServiceCategory,
  Appointment,
  ChatSession,
  Message,
} from "@/types";

// Initialize QueryClient
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

// Mock API functions (would be replaced with real API calls to Supabase)
export const api = {
  // Services
  getServices: async (): Promise<Service[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [...eyelashServices, ...nailServices, ...eyebrowServices];
  },

  getServicesByCategory: async (
    category: ServiceCategory
  ): Promise<Service[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    switch (category) {
      case "eyelash":
        return eyelashServices;
      case "nails":
        return nailServices;
      case "eyebrow":
        return eyebrowServices;
      default:
        return [];
    }
  },

  getServiceById: async (id: string): Promise<Service | undefined> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const allServices = [
      ...eyelashServices,
      ...nailServices,
      ...eyebrowServices,
    ];
    return allServices.find((service) => service.id === id);
  },

  getPopularServices: async (): Promise<Service[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const allServices = [
      ...eyelashServices,
      ...nailServices,
      ...eyebrowServices,
    ];
    return allServices.filter((service) => service.popular);
  },

  // Testimonials
  getTestimonials: async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return testimonials;
  },

  // Team
  getTeamMembers: async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return team;
  },

  // Gallery
  getGallery: async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return gallery;
  },

  getGalleryByCategory: async (category: ServiceCategory) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return gallery.filter((item) => item.category === category);
  },

  // Bookings
  createBooking: async (
    booking: Omit<Appointment, "id" | "status">
  ): Promise<Appointment> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Generate a fake ID and return the booking with a pending status
    return {
      ...booking,
      id: Math.random().toString(36).substring(2, 11),
      status: "pending",
    };
  },

  // Chat API functions
  getChatSessions: async (): Promise<ChatSession[]> => {
    // Mock implementation
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [
      {
        id: "chat1",
        userId: "user1",
        userName: "Nguyễn Văn A",
        lastMessage: "Tôi muốn đặt lịch vào ngày mai",
        lastMessageTime: new Date(),
        unreadCount: 2,
      },
      {
        id: "chat2",
        userId: "user2",
        userName: "Trần Thị B",
        lastMessage: "Cảm ơn bạn rất nhiều!",
        lastMessageTime: new Date(Date.now() - 3600000),
        unreadCount: 0,
      },
      {
        id: "chat3",
        userId: "user3",
        userName: "Lê Văn C",
        lastMessage: "Tôi có thể đổi lịch hẹn không?",
        lastMessageTime: new Date(Date.now() - 86400000),
        unreadCount: 1,
      },
      {
        id: "chat4",
        userId: "user4",
        userName: "Phạm Thị D",
        lastMessage: "Dịch vụ của bạn thật tuyệt vời",
        lastMessageTime: new Date(Date.now() - 172800000),
        unreadCount: 0,
      },
      {
        id: "chat5",
        userId: "user5",
        userName: "Hoàng Văn E",
        lastMessage: "Tôi muốn hỏi về giá dịch vụ",
        lastMessageTime: new Date(Date.now() - 259200000),
        unreadCount: 3,
      },
    ];
  },

  getChatMessages: async (chatId: string): Promise<Message[]> => {
    // Mock implementation
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Common messages for all chats
    const commonMessages = [
      {
        id: "msg1",
        userId: chatId.replace("chat", "user"),
        content: "Xin chào, tôi cần giúp đỡ về dịch vụ của bạn",
        timestamp: new Date(Date.now() - 3600000 * 2),
        isRead: true,
        isFromAdmin: false,
      },
      {
        id: "msg2",
        userId: chatId.replace("chat", "user"),
        adminId: "admin1",
        content: "Xin chào! Tôi có thể giúp gì cho bạn?",
        timestamp: new Date(Date.now() - 3600000),
        isRead: true,
        isFromAdmin: true,
      },
    ];

    // Specific messages for each chat
    let specificMessages: Message[] = [];

    switch (chatId) {
      case "chat1":
        specificMessages = [
          {
            id: "msg3",
            userId: "user1",
            content: "Tôi muốn đặt lịch vào ngày mai cho dịch vụ làm móng",
            timestamp: new Date(Date.now() - 1800000),
            isRead: true,
            isFromAdmin: false,
          },
          {
            id: "msg4",
            userId: "user1",
            adminId: "admin1",
            content:
              "Vâng, chúng tôi có thể sắp xếp. Bạn muốn đặt lịch vào thời gian nào?",
            timestamp: new Date(Date.now() - 1700000),
            isRead: true,
            isFromAdmin: true,
          },
          {
            id: "msg5",
            userId: "user1",
            content: "Tôi muốn đặt vào 2 giờ chiều",
            timestamp: new Date(Date.now() - 1600000),
            isRead: false,
            isFromAdmin: false,
          },
          {
            id: "msg6",
            userId: "user1",
            content: "Và tôi cũng muốn biết giá của dịch vụ này",
            timestamp: new Date(Date.now() - 1500000),
            isRead: false,
            isFromAdmin: false,
          },
        ];
        break;
      case "chat2":
        specificMessages = [
          {
            id: "msg3",
            userId: "user2",
            content: "Tôi vừa hoàn thành dịch vụ tại salon của bạn",
            timestamp: new Date(Date.now() - 1800000),
            isRead: true,
            isFromAdmin: false,
          },
          {
            id: "msg4",
            userId: "user2",
            adminId: "admin1",
            content: "Tuyệt vời! Bạn có hài lòng với dịch vụ không?",
            timestamp: new Date(Date.now() - 1700000),
            isRead: true,
            isFromAdmin: true,
          },
          {
            id: "msg5",
            userId: "user2",
            content: "Rất hài lòng! Cảm ơn bạn rất nhiều!",
            timestamp: new Date(Date.now() - 1600000),
            isRead: true,
            isFromAdmin: false,
          },
        ];
        break;
      case "chat3":
        specificMessages = [
          {
            id: "msg3",
            userId: "user3",
            content: "Tôi đã đặt lịch vào thứ 5 tuần này",
            timestamp: new Date(Date.now() - 1800000),
            isRead: true,
            isFromAdmin: false,
          },
          {
            id: "msg4",
            userId: "user3",
            adminId: "admin1",
            content:
              "Đúng rồi, chúng tôi đã xác nhận lịch hẹn của bạn vào 10 giờ sáng thứ 5.",
            timestamp: new Date(Date.now() - 1700000),
            isRead: true,
            isFromAdmin: true,
          },
          {
            id: "msg5",
            userId: "user3",
            content: "Tôi có thể đổi lịch hẹn không?",
            timestamp: new Date(Date.now() - 1600000),
            isRead: false,
            isFromAdmin: false,
          },
        ];
        break;
      case "chat4":
        specificMessages = [
          {
            id: "msg3",
            userId: "user4",
            content: "Tôi vừa làm móng tại salon của bạn hôm qua",
            timestamp: new Date(Date.now() - 1800000),
            isRead: true,
            isFromAdmin: false,
          },
          {
            id: "msg4",
            userId: "user4",
            adminId: "admin1",
            content:
              "Cảm ơn bạn đã ghé thăm! Bạn có hài lòng với dịch vụ không?",
            timestamp: new Date(Date.now() - 1700000),
            isRead: true,
            isFromAdmin: true,
          },
          {
            id: "msg5",
            userId: "user4",
            content: "Dịch vụ của bạn thật tuyệt vời",
            timestamp: new Date(Date.now() - 1600000),
            isRead: true,
            isFromAdmin: false,
          },
        ];
        break;
      case "chat5":
        specificMessages = [
          {
            id: "msg3",
            userId: "user5",
            content: "Xin chào, tôi muốn biết thêm về các dịch vụ của bạn",
            timestamp: new Date(Date.now() - 1800000),
            isRead: true,
            isFromAdmin: false,
          },
          {
            id: "msg4",
            userId: "user5",
            adminId: "admin1",
            content:
              "Chào bạn! Chúng tôi cung cấp nhiều dịch vụ như làm móng, mi và lông mày. Bạn quan tâm đến dịch vụ nào?",
            timestamp: new Date(Date.now() - 1700000),
            isRead: true,
            isFromAdmin: true,
          },
          {
            id: "msg5",
            userId: "user5",
            content: "Tôi muốn hỏi về giá dịch vụ làm móng",
            timestamp: new Date(Date.now() - 1600000),
            isRead: false,
            isFromAdmin: false,
          },
          {
            id: "msg6",
            userId: "user5",
            content: "Và các gói combo có khuyến mãi không?",
            timestamp: new Date(Date.now() - 1500000),
            isRead: false,
            isFromAdmin: false,
          },
          {
            id: "msg7",
            userId: "user5",
            content: "Tôi muốn đặt lịch vào cuối tuần này",
            timestamp: new Date(Date.now() - 1400000),
            isRead: false,
            isFromAdmin: false,
          },
        ];
        break;
      default:
        break;
    }

    return [...commonMessages, ...specificMessages];
  },

  sendMessage: async (
    chatId: string,
    content: string,
    isFromAdmin: boolean
  ): Promise<Message> => {
    // Mock implementation
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      id: `msg${Date.now()}`,
      userId: chatId.replace("chat", "user"),
      adminId: isFromAdmin ? "admin1" : undefined,
      content,
      timestamp: new Date(),
      isRead: false,
      isFromAdmin,
    };
  },

  // chatId: string
  markMessagesAsRead: async (chatId: string): Promise<boolean> => {
    console.log(chatId);

    // Mock implementation
    await new Promise((resolve) => setTimeout(resolve, 300));
    return true;
  },
};
