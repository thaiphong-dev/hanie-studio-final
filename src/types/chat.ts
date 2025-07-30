export interface ChatSession {
  id: string
  userId: string
  userName: string
  lastMessage: string
  lastMessageTime: Date
  unreadCount: number
}

export interface Message {
  id: string
  userId: string
  adminId?: string
  content: string
  timestamp: Date
  isRead: boolean
  isFromAdmin: boolean
}

