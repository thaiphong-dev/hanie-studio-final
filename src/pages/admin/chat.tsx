import type React from "react";
import { useState, useEffect, useRef } from "react";
import { useStore } from "@/stores/useStore";
import {
  Avatar,
  Box,
  TextField,
  Card,
  Tabs,
  Tab,
  Chip,
  IconButton,
} from "@mui/material";
import {
  Search,
  Phone,
  Videocam,
  Info,
  Image as ImageIcon,
  EmojiEmotions,
  AttachFile,
  Send,
  Check,
  CheckCircle,
} from "@mui/icons-material";
import { formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";
import type { ChatSession, Message } from "@/types/chat";
import { api } from "@/lib/api";

export default function AdminChatPage() {
  const { language } = useStore();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [filteredSessions, setFilteredSessions] = useState<ChatSession[]>([]);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContentRef = useRef<HTMLDivElement>(null);

  // Fetch chat sessions
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const data = await api.getChatSessions();
        setSessions(data);
        setFilteredSessions(data);

        if (data.length > 0 && !selectedChat) {
          setSelectedChat(data[0].id);
        }

        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching chat sessions:", error);
        setIsLoading(false);
      }
    };

    fetchSessions();
    // Poll for new sessions every 30 seconds
    const interval = setInterval(fetchSessions, 30000);
    return () => clearInterval(interval);
  }, [selectedChat]);

  // Filter sessions when search query changes
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredSessions(sessions);
    } else {
      const filtered = sessions.filter(
        (session) =>
          session.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          session.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSessions(filtered);
    }
  }, [searchQuery, sessions]);

  // Fetch messages for selected chat
  useEffect(() => {
    if (selectedChat) {
      const fetchMessages = async () => {
        try {
          const data = await api.getChatMessages(selectedChat);
          setMessages(data);
          await api.markMessagesAsRead(selectedChat);

          // Update unread count in sessions
          setSessions((prev) =>
            prev.map((session) =>
              session.id === selectedChat
                ? { ...session, unreadCount: 0 }
                : session
            )
          );
        } catch (error) {
          console.error("Error fetching messages:", error);
        }
      };

      fetchMessages();
      // Poll for new messages every 5 seconds
      const interval = setInterval(fetchMessages, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedChat]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && selectedChat) {
      try {
        const sentMessage = await api.sendMessage(
          selectedChat,
          newMessage,
          true
        );
        setMessages((prev) => [...prev, sentMessage]);
        setNewMessage("");

        // Update last message in sessions
        setSessions((prev) =>
          prev.map((session) =>
            session.id === selectedChat
              ? {
                  ...session,
                  lastMessage: newMessage,
                  lastMessageTime: new Date(),
                }
              : session
          )
        );
      } catch (error) {
        console.error("Error sending message:", error);
      }
    }
  };

  const formatMessageTime = (date: Date) => {
    const today = new Date();
    const messageDate = new Date(date);

    if (
      messageDate.getDate() === today.getDate() &&
      messageDate.getMonth() === today.getMonth() &&
      messageDate.getFullYear() === today.getFullYear()
    ) {
      // Today, show time only
      return messageDate.toLocaleTimeString(
        language === "en" ? "en-US" : "vi-VN",
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      );
    } else {
      // Not today, show relative time
      return formatDistanceToNow(messageDate, {
        addSuffix: true,
        locale: language === "en" ? undefined : vi,
      });
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getMessageStatus = (message: Message) => {
    if (message.isFromAdmin) {
      if (message.isRead) {
        return <CheckCircle fontSize="small" color="primary" />;
      } else {
        return <Check fontSize="small" color="action" />;
      }
    }
    return null;
  };

  if (isLoading) {
    return (
      <Box className="flex items-center justify-center h-[calc(100vh-100px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </Box>
    );
  }

  return (
    <Box className="h-[calc(100vh-100px)] overflow-hidden">
      <Card className="h-full">
        <Box className="grid grid-cols-1 md:grid-cols-4 h-full">
          {/* Sidebar with chat list */}
          <Box className="col-span-1 border-r">
            <Box className="p-4">
              <Box className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <TextField
                  placeholder={
                    language === "en"
                      ? "Search conversations..."
                      : "Tìm kiếm cuộc trò chuyện..."
                  }
                  className="w-full"
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setSearchQuery(e.target.value)
                  }
                  InputProps={{
                    startAdornment: <Search className="mr-2 h-4 w-4" />,
                  }}
                />
              </Box>
            </Box>

            <Tabs value="all" className="px-4">
              <Box className="w-full">
                <Tab label={language === "en" ? "All" : "Tất cả"} value="all" />
                <Tab
                  label={language === "en" ? "Unread" : "Chưa đọc"}
                  value="unread"
                />
              </Box>

              <Box className="overflow-y-auto h-[calc(100vh-230px)]">
                {filteredSessions.length === 0 ? (
                  <Box className="text-center py-8 text-muted-foreground">
                    {language === "en"
                      ? "No conversations found"
                      : "Không tìm thấy cuộc trò chuyện nào"}
                  </Box>
                ) : (
                  filteredSessions.map((session) => (
                    <Box
                      key={session.id}
                      className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-muted transition-colors ${
                        selectedChat === session.id ? "bg-muted" : ""
                      }`}
                      onClick={() => setSelectedChat(session.id)}
                    >
                      <Avatar>{getInitials(session.userName)}</Avatar>
                      <Box className="flex-1 min-w-0">
                        <Box className="flex justify-between items-center">
                          <p
                            className={`font-medium truncate ${
                              session.unreadCount > 0 ? "font-semibold" : ""
                            }`}
                          >
                            {session.userName}
                          </p>
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(
                              new Date(session.lastMessageTime),
                              {
                                addSuffix: false,
                                locale: language === "en" ? undefined : vi,
                              }
                            )}
                          </span>
                        </Box>
                        <Box className="flex items-center gap-1">
                          <p
                            className={`text-sm truncate ${
                              session.unreadCount > 0
                                ? "text-foreground font-medium"
                                : "text-muted-foreground"
                            }`}
                          >
                            {session.lastMessage}
                          </p>
                        </Box>
                      </Box>
                      {session.unreadCount > 0 && (
                        <Chip
                          label={session.unreadCount}
                          color="primary"
                          size="small"
                        />
                      )}
                    </Box>
                  ))
                )}
              </Box>
            </Tabs>
          </Box>

          {/* Chat content */}
          <Box className="col-span-1 md:col-span-3 flex flex-col h-full">
            {selectedChat ? (
              <>
                {/* Chat header */}
                <Box className="p-4 border-b flex items-center justify-between">
                  <Box className="flex items-center gap-3">
                    <Avatar>
                      {getInitials(
                        sessions.find((s) => s.id === selectedChat)?.userName ||
                          ""
                      )}
                    </Avatar>
                    <Box>
                      <h3 className="font-medium">
                        {sessions.find((s) => s.id === selectedChat)?.userName}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {language === "en" ? "Active now" : "Đang hoạt động"}
                      </p>
                    </Box>
                  </Box>
                  <Box className="flex items-center gap-2">
                    <IconButton>
                      <Phone />
                    </IconButton>
                    <IconButton>
                      <Videocam />
                    </IconButton>
                    <IconButton>
                      <Info />
                    </IconButton>
                  </Box>
                </Box>

                {/* Messages */}
                <Box
                  ref={chatContentRef}
                  className="flex-1 overflow-y-auto p-4 space-y-4"
                >
                  {messages.map((message, index) => {
                    // Check if we should show date separator
                    const showDateSeparator =
                      index === 0 ||
                      new Date(message.timestamp).toDateString() !==
                        new Date(messages[index - 1].timestamp).toDateString();

                    // Check if this is a new sender compared to previous message
                    const isNewSender =
                      index === 0 ||
                      message.isFromAdmin !== messages[index - 1].isFromAdmin;

                    return (
                      <Box key={message.id}>
                        {showDateSeparator && (
                          <Box className="flex justify-center my-4">
                            <Chip
                              label={new Date(
                                message.timestamp
                              ).toLocaleDateString(
                                language === "en" ? "en-US" : "vi-VN",
                                {
                                  weekday: "long",
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                }
                              )}
                              size="small"
                            />
                          </Box>
                        )}

                        <Box
                          className={`flex ${
                            message.isFromAdmin
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <Box className="flex max-w-[80%]">
                            {!message.isFromAdmin && isNewSender && (
                              <Avatar className="h-8 w-8 mr-2 mt-1">
                                {getInitials(
                                  sessions.find((s) => s.id === selectedChat)
                                    ?.userName || ""
                                )}
                              </Avatar>
                            )}

                            <Box>
                              <Box
                                className={`px-4 py-2 rounded-2xl ${
                                  message.isFromAdmin
                                    ? "bg-primary text-primary-foreground rounded-tr-none"
                                    : "bg-muted rounded-tl-none"
                                }`}
                              >
                                <p>{message.content}</p>
                              </Box>
                              <Box className="flex items-center mt-1 text-xs text-muted-foreground">
                                <span>
                                  {formatMessageTime(
                                    new Date(message.timestamp)
                                  )}
                                </span>
                                <span className="ml-1">
                                  {getMessageStatus(message)}
                                </span>
                              </Box>
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </Box>

                {/* Message input */}
                <Box className="p-4 border-t">
                  <form
                    onSubmit={handleSendMessage}
                    className="flex items-center gap-2"
                  >
                    <IconButton>
                      <AttachFile />
                    </IconButton>
                    <IconButton>
                      <ImageIcon />
                    </IconButton>
                    <IconButton>
                      <EmojiEmotions />
                    </IconButton>
                    <TextField
                      value={newMessage}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNewMessage(e.target.value)
                      }
                      placeholder={
                        language === "en"
                          ? "Type a message..."
                          : "Nhập tin nhắn..."
                      }
                      className="flex-1"
                      fullWidth
                    />
                    <IconButton type="submit" disabled={!newMessage.trim()}>
                      <Send />
                    </IconButton>
                  </form>
                </Box>
              </>
            ) : (
              <Box className="flex flex-col items-center justify-center h-full text-center p-4">
                <Box className="mb-4">
                  <MessageIcon className="text-muted-foreground" />
                </Box>
                <h3 className="text-xl font-medium mb-2">
                  {language === "en" ? "Your Messages" : "Tin nhắn của bạn"}
                </h3>
                <p className="text-muted-foreground max-w-md">
                  {language === "en"
                    ? "Select a conversation to start chatting"
                    : "Chọn một cuộc trò chuyện để bắt đầu nhắn tin"}
                </p>
              </Box>
            )}
          </Box>
        </Box>
      </Card>
    </Box>
  );
}

// Fallback icon if MessageCircle is not available
function MessageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
