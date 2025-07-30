import { useState, useEffect, useRef } from "react";
import {
  Button,
  TextField,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Avatar,
  Divider,
  Box,
  Paper,
} from "@mui/material";
import type { LegacyChatSession, Message } from "@/types/legacy";
import { api } from "@/lib/api";
import { formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";

export function ChatInterface() {
  const [sessions, setSessions] = useState<LegacyChatSession[]>([]);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchSessions = async () => {
      const data = await api.getChatSessions();
      setSessions(data);
      if (data.length > 0 && !selectedChat) {
        setSelectedChat(data[0].id);
      }
    };

    fetchSessions();
    const interval = setInterval(fetchSessions, 30000);
    return () => clearInterval(interval);
  }, [selectedChat]);

  useEffect(() => {
    if (selectedChat) {
      const fetchMessages = async () => {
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
      };

      fetchMessages();
      const interval = setInterval(fetchMessages, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && selectedChat) {
      const sentMessage = await api.sendMessage(selectedChat, newMessage, true);
      setMessages((prev) => [...prev, sentMessage]);
      setNewMessage("");
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Box className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[calc(100vh-200px)]">
      <Card className="md:col-span-1 overflow-hidden">
        <CardHeader>
          <Typography variant="h6">Cuộc trò chuyện</Typography>
        </CardHeader>
        <CardContent className="p-0 overflow-y-auto h-[calc(100vh-280px)]">
          {sessions.map((session) => (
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
                  <Typography className="font-medium truncate">
                    {session.userName}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatDistanceToNow(new Date(session.lastMessageTime), {
                      addSuffix: true,
                      locale: vi,
                    })}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  className="truncate"
                >
                  {session.lastMessage}
                </Typography>
              </Box>
              {session.unreadCount > 0 && (
                <Box
                  className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center"
                  sx={{
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  }}
                >
                  <Typography variant="caption">
                    {session.unreadCount}
                  </Typography>
                </Box>
              )}
            </Box>
          ))}
        </CardContent>
      </Card>

      <Card className="md:col-span-2 flex flex-col">
        {selectedChat ? (
          <>
            <CardHeader className="pb-2">
              <Typography variant="h6">
                {sessions.find((s) => s.id === selectedChat)?.userName ||
                  "Chat"}
              </Typography>
            </CardHeader>
            <Divider />
            <CardContent className="flex-1 overflow-y-auto p-4 h-[calc(100vh-350px)]">
              {messages.map((message) => {
                const isFromAdmin = message.sender === 'hanie';
                return (
                  <Box
                    key={message.id}
                    className={`flex mb-4 ${
                      isFromAdmin ? "justify-end" : "justify-start"
                    }`}
                  >
                    <Paper
                      elevation={1}
                      className={`max-w-[80%] p-3 rounded-lg ${
                        isFromAdmin
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                      sx={{
                        bgcolor: isFromAdmin
                          ? "primary.main"
                          : "action.hover",
                        color: isFromAdmin
                          ? "primary.contrastText"
                          : "text.primary",
                      }}
                    >
                      <Typography>{message.content}</Typography>
                      <Typography
                        variant="caption"
                        sx={{ opacity: 0.7, display: "block", mt: 1 }}
                      >
                        {formatDistanceToNow(new Date(message.timestamp), {
                          addSuffix: true,
                          locale: vi,
                        })}
                      </Typography>
                    </Paper>
                  </Box>
                );
              })}
              <div ref={messagesEndRef} />
            </CardContent>
            <Box className="p-4 pt-0">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <TextField
                  value={newMessage}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewMessage(e.target.value)
                  }
                  placeholder="Nhập tin nhắn..."
                  className="flex-1"
                  size="small"
                  fullWidth
                />
                <Button
                  type="submit"
                  variant="contained"
                  disabled={!newMessage.trim()}
                >
                  Gửi
                </Button>
              </form>
            </Box>
          </>
        ) : (
          <CardContent className="flex items-center justify-center h-full">
            <Typography color="text.secondary">
              Chọn một cuộc trò chuyện để bắt đầu
            </Typography>
          </CardContent>
        )}
      </Card>
    </Box>
  );
}
