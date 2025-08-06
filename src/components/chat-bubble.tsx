'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, X } from 'lucide-react';
import { useAuth } from '@/stores/authStore';
import { useStore } from '@/stores/useStore';
import { supabase } from '@/lib/supabaseClient';

interface ChatMessage {
  id: string;
  sender: 'user' | 'hanie';
  sender_name: string;
  content: string;
  image_url?: string;
  sent_at: string;
}

export function ChatBubble() {
  const { isAuthenticated, user, accessToken } = useAuth();
  const { language } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => {
    if (!isAuthenticated) {
      // Redirect to login if not authenticated
      window.location.href = '/login';
      return;
    }
    setIsOpen(!isOpen);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = async () => {
    try {
      if (!accessToken) {
        console.error('No access token found');
        return;
      }

      const response = await fetch('/api/chat/sessions', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.session_id) {
          setSessionId(data.session_id);
          await loadMessages(data.session_id);
        }
      } else if (response.status === 401) {
        console.log('Token expired, attempting to refresh...');
        // Try to refresh token
        try {
          const refreshResponse = await fetch('/api/auth/refresh', {
            method: 'POST',
            credentials: 'include',
          });
          
          if (refreshResponse.ok) {
            // Token refreshed successfully
            console.log('Token refreshed successfully');
            // Retry the original request
            await loadChatHistory();
          } else {
            console.error('Failed to refresh token');
            // Redirect to login
            window.location.href = '/login';
          }
        } catch (refreshError) {
          console.error('Error refreshing token:', refreshError);
          window.location.href = '/login';
        }
      } else {
        console.error('Failed to load chat history:', response.status, response.statusText);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const loadMessages = async (sessionId: string) => {
    try {
      if (!accessToken) {
        console.error('No access token found');
        return;
      }

      const response = await fetch(`/api/chat/messages?session_id=${sessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
      } else {
        console.error('Failed to load messages:', response.status, response.statusText);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !isAuthenticated) return;

    const messageToSend = newMessage.trim();
    setNewMessage('');

    // Add message to UI immediately for better UX
    const tempMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      sender_name: user?.fullName || 'User',
      content: messageToSend,
      sent_at: new Date().toISOString(),
    };

    setMessages(prev => [...prev, tempMessage]);
    scrollToBottom();

    try {
      if (!accessToken) {
        console.error('No access token found');
        return;
      }

      const response = await fetch('/api/chat/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          session_id: sessionId,
          content: messageToSend,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.session_id && !sessionId) {
          setSessionId(data.session_id);
        }
        
        // Replace temp message with real message from server
        setMessages(prev => 
          prev.map(msg => 
            msg.id === tempMessage.id ? { ...tempMessage, id: data.user_message?.id || tempMessage.id } : msg
          )
        );
        
        // Add admin response if provided
        if (data.admin_response) {
          const adminMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            sender: 'hanie',
            sender_name: 'Hanie Studio',
            content: data.admin_response,
            sent_at: new Date().toISOString(),
          };
          setMessages(prev => [...prev, adminMessage]);
          scrollToBottom();
        }
      } else {
        console.error('Failed to send message:', response.status, response.statusText);
        // Remove temp message if failed
        setMessages(prev => prev.filter(msg => msg.id !== tempMessage.id));
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Remove temp message if failed
      setMessages(prev => prev.filter(msg => msg.id !== tempMessage.id));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Setup realtime subscription for chat messages
  useEffect(() => {
    if (!sessionId || !isAuthenticated) return;

    const channel = supabase
      .channel(`chat_messages_${sessionId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `session_id=eq.${sessionId}`,
        },
        (payload) => {
          const newMessage = payload.new as ChatMessage;
          
          // Only add if it's from admin and not already in the list
          if (newMessage.sender === 'hanie') {
            setMessages(prev => {
              // Check if message already exists
              const exists = prev.some(msg => msg.id === newMessage.id);
              if (!exists) {
                return [...prev, newMessage];
              }
              return prev;
            });
            scrollToBottom();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionId, isAuthenticated]);

  // Load chat history when authenticated
  useEffect(() => {
    if (isAuthenticated && isOpen) {
      loadChatHistory();
    }
  }, [isAuthenticated, isOpen]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="fixed bottom-[80px] right-4 z-50">
      {/* Chat Bubble Button */}
      <motion.button
        data-chat-bubble
        onClick={toggleChat}
        className="bg-accent text-accent-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 w-80 h-96 bg-background border border-border rounded-lg shadow-2xl flex flex-col"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <MessageCircle className="h-4 w-4 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {language === 'en' ? 'Chat Support' : 'Hỗ trợ trực tuyến'}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {language === 'en' ? 'We\'re here to help!' : 'Chúng tôi sẵn sàng hỗ trợ!'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="h-4 w-4 text-foreground" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">
                    {language === 'en' ? 'Start a conversation' : 'Bắt đầu cuộc trò chuyện'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {language === 'en' 
                      ? 'How can we help you today?' 
                      : 'Chúng tôi có thể giúp gì cho bạn hôm nay?'
                    }
                  </p>
                </div>
              ) : (
                messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs px-3 py-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted text-foreground'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'user' 
                          ? 'text-accent-foreground/70' 
                          : 'text-muted-foreground'
                      }`}>
                        {new Date(message.sent_at).toLocaleTimeString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </motion.div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={language === 'en' ? 'Type a message...' : 'Nhập tin nhắn...'}
                  className="flex-1 px-3 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent text-foreground placeholder-muted-foreground text-sm"
                />
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  className="p-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
