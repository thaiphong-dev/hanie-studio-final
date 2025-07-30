import React, { useState, useEffect, useRef } from "react";

import {
  InputBase,
  Avatar,
  IconButton,
  Typography,
  Box,
  Paper,
} from "@mui/material";

import MessageIcon from "@mui/icons-material/Message";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";

import { useStore } from "@/stores/useStore";
import { useAuth } from "@/stores/authStore";

interface Message {
  id: string;
  content: string;
  sender: "user" | "admin";
  timestamp: Date;
}

export function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { language } = useStore();
  const { user } = useAuth();

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          content:
            language === "en"
              ? "Hello! How can we help you today?"
              : "Xin chào! Chúng tôi có thể giúp gì cho bạn hôm nay?",
          sender: "admin",
          timestamp: new Date(),
        },
      ]);
    }
  }, [language, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const simulateAdminResponse = () => {
    setIsTyping(true);
    setTimeout(() => {
      const responses = [
        language === "en"
          ? "Thank you for your message! Our team will get back to you shortly."
          : "Cảm ơn tin nhắn của bạn! Đội ngũ của chúng tôi sẽ phản hồi sớm.",
        language === "en"
          ? "We appreciate your inquiry. Is there anything else you'd like to know?"
          : "Chúng tôi đánh giá cao câu hỏi của bạn. Bạn có muốn biết thêm điều gì khác không?",
        language === "en"
          ? "Got it! We'll look into this for you right away."
          : "Đã hiểu! Chúng tôi sẽ xem xét vấn đề này ngay lập tức.",
      ];

      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          content: randomResponse,
          sender: "admin",
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        content: newMessage,
        sender: "user",
        timestamp: new Date(),
      },
    ]);
    setNewMessage("");
    simulateAdminResponse();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // const formatTime = (date: Date) => {
  //   return date.toLocaleTimeString(language === "en" ? "en-US" : "vi-VN", {
  //     hour: "2-digit",
  //     minute: "2-digit",
  //   });
  // };

  // Helper to get user initials
  const getUserInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <>
      {/* Chat Bubble Button */}
      {!isOpen && (
        <IconButton
          onClick={() => setIsOpen(true)}
          aria-label={language === "en" ? "Open chat" : "Mở chat"}
          color="primary"
          size="large"
          className="fixed bottom-6 right-6 z-50 bg-accent text-white rounded-full shadow-lg hover:bg-accent/90 transition-transform"
          sx={{
            width: 56,
            height: 56,
            bgcolor: "primary.main",
            "&:hover": { bgcolor: "primary.dark" },
            transform: isOpen ? "scale(0)" : "scale(1)",
            transition: "transform 0.3s",
          }}
        >
          <MessageIcon fontSize="medium" />
        </IconButton>
      )}

      {/* Chat Window */}
      <Paper
        elevation={8}
        className={`!text-foreground fixed bottom-0 right-0 z-50 w-full sm:w-96 bg-background border  rounded-t-lg shadow-xl transition-transform duration-300`}
        sx={{
          maxHeight: "80vh",
          transform: isOpen ? "translateY(0)" : "translateY(100%)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Chat Header */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          p={2}
          borderBottom={1}
          borderColor="divider"
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar alt="Admin" src="/images/admin-avatar.jpg" />
            <Box>
              <Typography
                variant="subtitle1"
                color="textPrimary"
                fontWeight="medium"
              >
                Hanie Studio
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {language === "en" ? "Customer Support" : "Hỗ Trợ Khách Hàng"}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={() => setIsOpen(false)} size="large">
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Chat Messages */}
        <Box
          sx={{
            p: 2,
            overflowY: "auto",
            flexGrow: 1,
            minHeight: 300,
            maxHeight: "60vh",
          }}
        >
          {messages.map((message) => (
            <Box
              key={message.id}
              display="flex"
              justifyContent={
                message.sender === "user" ? "flex-end" : "flex-start"
              }
              mb={2}
              alignItems="flex-end"
              gap={1}
            >
              {message.sender === "admin" && (
                <Avatar alt="Admin" src="/images/admin-avatar.jpg" />
              )}
              <Box
                sx={{
                  bgcolor:
                    message.sender === "user" ? "primary.main" : "grey.300",
                  color:
                    message.sender === "user"
                      ? "primary.contrastText"
                      : "text.primary",
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  maxWidth: "80%",
                  display: "inline-block",
                }}
              >
                <Typography variant="body2">{message.content}</Typography>
              </Box>
              {message.sender === "user" && user && (
                <Avatar alt={user.fullName || ""} src={user.avatar || ""}>
                  {!user.avatar && getUserInitials(user.fullName || "")}
                </Avatar>
              )}
            </Box>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <Box display="flex" alignItems="center" mb={2} gap={1}>
              <Avatar alt="Admin" src="/images/admin-avatar.jpg" />
              <Box
                sx={{
                  bgcolor: "grey.300",
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  display: "flex",
                  gap: 0.5,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    bgcolor: "grey.600",
                    borderRadius: "50%",
                    animation: "bounce 1.4s infinite ease-in-out",
                    animationDelay: "0ms",
                  }}
                />
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    bgcolor: "grey.600",
                    borderRadius: "50%",
                    animation: "bounce 1.4s infinite ease-in-out",
                    animationDelay: "200ms",
                  }}
                />
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    bgcolor: "grey.600",
                    borderRadius: "50%",
                    animation: "bounce 1.4s infinite ease-in-out",
                    animationDelay: "400ms",
                  }}
                />
              </Box>
            </Box>
          )}

          <div ref={messagesEndRef} />
        </Box>

        {/* Chat Input */}
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          p={2}
          borderTop={1}
          borderColor="divider"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <IconButton size="large" color="primary">
            <AttachFileIcon />
          </IconButton>

          <InputBase
            placeholder={
              language === "en" ? "Type a message..." : "Nhập tin nhắn..."
            }
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            sx={{ flexGrow: 1 }}
            multiline
            maxRows={4}
            inputProps={{ "aria-label": "chat input" }}
          />

          <IconButton size="large" color="primary">
            <InsertEmoticonIcon />
          </IconButton>

          <IconButton
            type="submit"
            size="large"
            color="primary"
            disabled={!newMessage.trim()}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Paper>

      {/* Styles for bounce animation */}
      <style>
        {`
          @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
          }
        `}
      </style>
    </>
  );
}
