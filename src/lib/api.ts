import { QueryClient } from "@tanstack/react-query";
import { testimonials } from "@/data/testimonials";
import { team } from "@/data/team";
import { gallery } from "@/data/gallery";
import { supabase } from "./supabaseClient";
import type {
  ServiceCategory,
  Message,
  LegacyChatSession,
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

// API functions using Supabase
export const api = {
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

  // Bookings - Call stored procedure
  createBooking: async (bookingData: {
    user_id: string;
    booking_group_id: string | null;
    details: Array<{
      category_id: string;
      slot_id: string;
    }>;
    customer_info: {
      name: string;
      phone: string;
      email?: string;
      notes?: string;
    };
  }): Promise<{ appointment_id: string }> => {
    try {
      const { data, error } = await supabase.rpc('create_appointment_fixed', {
        p_user_id: bookingData.user_id,
        p_booking_group_id: bookingData.booking_group_id,
        p_details: bookingData.details
      });

      if (error) {
        throw new Error(error.message);
      }

      return { appointment_id: data };
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },

  // Chat API functions
  getChatSessions: async (): Promise<LegacyChatSession[]> => {
    // Mock implementation
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [
      {
        id: "chat1",
        userId: "user1",
        userName: "Nguyễn Văn A",
        lastMessage: "Tôi muốn đặt lịch vào ngày mai",
        lastMessageTime: new Date().toISOString(),
        unreadCount: 2,
      },
      {
        id: "chat2",
        userId: "user2",
        userName: "Trần Thị B",
        lastMessage: "Cảm ơn bạn rất nhiều!",
        lastMessageTime: new Date(Date.now() - 3600000).toISOString(),
        unreadCount: 0,
      },
      {
        id: "chat3",
        userId: "user3",
        userName: "Lê Văn C",
        lastMessage: "Tôi có thể đổi lịch hẹn không?",
        lastMessageTime: new Date(Date.now() - 86400000).toISOString(),
        unreadCount: 1,
      },
      {
        id: "chat4",
        userId: "user4",
        userName: "Phạm Thị D",
        lastMessage: "Dịch vụ của bạn thật tuyệt vời",
        lastMessageTime: new Date(Date.now() - 172800000).toISOString(),
        unreadCount: 0,
      },
      {
        id: "chat5",
        userId: "user5",
        userName: "Hoàng Văn E",
        lastMessage: "Tôi muốn hỏi về giá dịch vụ",
        lastMessageTime: new Date(Date.now() - 259200000).toISOString(),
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
        sessionId: chatId,
        sender: "user" as const,
        content: "Xin chào, tôi cần giúp đỡ về dịch vụ của bạn",
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
      },
      {
        id: "msg2",
        sessionId: chatId,
        sender: "hanie" as const,
        content: "Xin chào! Tôi có thể giúp gì cho bạn?",
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
    ];

    // Specific messages for each chat
    let specificMessages: Message[] = [];

    switch (chatId) {
      case "chat1":
        specificMessages = [
          {
            id: "msg3",
            sessionId: chatId,
            sender: "user" as const,
            content: "Tôi muốn đặt lịch vào ngày mai cho dịch vụ làm móng",
            timestamp: new Date(Date.now() - 1800000).toISOString(),
          },
          {
            id: "msg4",
            sessionId: chatId,
            sender: "hanie" as const,
            content:
              "Vâng, chúng tôi có thể sắp xếp. Bạn muốn đặt lịch vào thời gian nào?",
            timestamp: new Date(Date.now() - 1700000).toISOString(),
          },
          {
            id: "msg5",
            sessionId: chatId,
            sender: "user" as const,
            content: "Tôi muốn đặt vào 2 giờ chiều",
            timestamp: new Date(Date.now() - 1600000).toISOString(),
          },
          {
            id: "msg6",
            sessionId: chatId,
            sender: "user" as const,
            content: "Và tôi cũng muốn biết giá của dịch vụ này",
            timestamp: new Date(Date.now() - 1500000).toISOString(),
          },
        ];
        break;
      case "chat2":
        specificMessages = [
          {
            id: "msg3",
            sessionId: chatId,
            sender: "user" as const,
            content: "Tôi vừa hoàn thành dịch vụ tại salon của bạn",
            timestamp: new Date(Date.now() - 1800000).toISOString(),
          },
          {
            id: "msg4",
            sessionId: chatId,
            sender: "hanie" as const,
            content: "Tuyệt vời! Bạn có hài lòng với dịch vụ không?",
            timestamp: new Date(Date.now() - 1700000).toISOString(),
          },
          {
            id: "msg5",
            sessionId: chatId,
            sender: "user" as const,
            content: "Rất hài lòng! Cảm ơn bạn rất nhiều!",
            timestamp: new Date(Date.now() - 1600000).toISOString(),
          },
        ];
        break;
      case "chat3":
        specificMessages = [
          {
            id: "msg3",
            sessionId: chatId,
            sender: "user" as const,
            content: "Tôi đã đặt lịch vào thứ 5 tuần này",
            timestamp: new Date(Date.now() - 1800000).toISOString(),
          },
          {
            id: "msg4",
            sessionId: chatId,
            sender: "hanie" as const,
            content:
              "Đúng rồi, chúng tôi đã xác nhận lịch hẹn của bạn vào 10 giờ sáng thứ 5.",
            timestamp: new Date(Date.now() - 1700000).toISOString(),
          },
          {
            id: "msg5",
            sessionId: chatId,
            sender: "user" as const,
            content: "Tôi có thể đổi lịch hẹn không?",
            timestamp: new Date(Date.now() - 1600000).toISOString(),
          },
        ];
        break;
      case "chat4":
        specificMessages = [
          {
            id: "msg3",
            sessionId: chatId,
            sender: "user" as const,
            content: "Tôi vừa làm móng tại salon của bạn hôm qua",
            timestamp: new Date(Date.now() - 1800000).toISOString(),
          },
          {
            id: "msg4",
            sessionId: chatId,
            sender: "hanie" as const,
            content:
              "Cảm ơn bạn đã ghé thăm! Bạn có hài lòng với dịch vụ không?",
            timestamp: new Date(Date.now() - 1700000).toISOString(),
          },
          {
            id: "msg5",
            sessionId: chatId,
            sender: "user" as const,
            content: "Dịch vụ của bạn thật tuyệt vời",
            timestamp: new Date(Date.now() - 1600000).toISOString(),
          },
        ];
        break;
      case "chat5":
        specificMessages = [
          {
            id: "msg3",
            sessionId: chatId,
            sender: "user" as const,
            content: "Xin chào, tôi muốn biết thêm về các dịch vụ của bạn",
            timestamp: new Date(Date.now() - 1800000).toISOString(),
          },
          {
            id: "msg4",
            sessionId: chatId,
            sender: "hanie" as const,
            content:
              "Chào bạn! Chúng tôi cung cấp nhiều dịch vụ như làm móng, mi và lông mày. Bạn quan tâm đến dịch vụ nào?",
            timestamp: new Date(Date.now() - 1700000).toISOString(),
          },
          {
            id: "msg5",
            sessionId: chatId,
            sender: "user" as const,
            content: "Tôi muốn hỏi về giá dịch vụ làm móng",
            timestamp: new Date(Date.now() - 1600000).toISOString(),
          },
          {
            id: "msg6",
            sessionId: chatId,
            sender: "user" as const,
            content: "Và các gói combo có khuyến mãi không?",
            timestamp: new Date(Date.now() - 1500000).toISOString(),
          },
          {
            id: "msg7",
            sessionId: chatId,
            sender: "user" as const,
            content: "Tôi muốn đặt lịch vào cuối tuần này",
            timestamp: new Date(Date.now() - 1400000).toISOString(),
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
      sessionId: chatId,
      sender: isFromAdmin ? "hanie" as const : "user" as const,
      content,
      timestamp: new Date().toISOString(),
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
