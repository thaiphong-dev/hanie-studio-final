'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Search, 
  MoreVertical, 
  Phone, 
  Video, 
  Info,
  User,
  MessageCircle
} from 'lucide-react';
import { useAuth } from '@/stores/authStore';
import { useStore } from '@/stores/useStore';
import { supabase } from '@/lib/supabaseClient';

interface ChatSession {
  id: string;
  user_id: string;
  user_phone: string;
  user_name: string;
  created_at: string;
  last_message: string | null;
  unread_count: number;
}

interface ChatMessage {
  id: string;
  session_id: string;
  sender: 'user' | 'hanie';
  sender_name: string;
  content: string;
  sent_at: string;
}

export function AdminChatInterface() {
  const { accessToken } = useAuth();
  const { language } = useStore();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load chat sessions
  const loadSessions = async () => {
    try {
      const response = await fetch('/api/admin/chat/sessions', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setSessions(data.sessions || []);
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
            await loadSessions();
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
        console.error('Failed to load sessions:', response.status, response.statusText);
      }
    } catch (error) {
      console.error('Error loading sessions:', error);
    }
  };

  // Load messages for selected session
  const loadMessages = async (sessionId: string) => {
    try {
      const response = await fetch(`/api/admin/chat/messages?session_id=${sessionId}`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
        scrollToBottom();
      } else {
        console.error('Failed to load messages:', response.status, response.statusText);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  // Send message
  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedSession) return;

    const messageToSend = newMessage.trim();
    setNewMessage('');

    // Add message to UI immediately for better UX
    const tempMessage: ChatMessage = {
      id: Date.now().toString(),
      session_id: selectedSession.id,
      sender: 'hanie',
      sender_name: 'Hanie Studio',
      content: messageToSend,
      sent_at: new Date().toISOString(),
    };

    setMessages(prev => [...prev, tempMessage]);
    scrollToBottom();

    try {
      const response = await fetch('/api/admin/chat/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          session_id: selectedSession.id,
          content: messageToSend,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        // Replace temp message with real message from server
        setMessages(prev => 
          prev.map(msg => 
            msg.id === tempMessage.id ? data.message : msg
          )
        );
        
        // Update last message in sessions
        setSessions(prev => 
          prev.map(session => 
            session.id === selectedSession.id 
              ? { ...session, last_message: messageToSend }
              : session
          )
        );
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

  // Handle session selection
  const handleSessionSelect = (session: ChatSession) => {
    setSelectedSession(session);
    loadMessages(session.id);
  };

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Filter sessions based on search
  const filteredSessions = sessions.filter(session =>
    session.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    session.user_phone.includes(searchTerm) ||
    (session.last_message && session.last_message.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Format timestamp
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `${diffInMinutes} phút`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} giờ`;
    } else {
      return date.toLocaleDateString('vi-VN');
    }
  };

  // Setup realtime subscription for chat messages
  useEffect(() => {
    if (!selectedSession) return;

    const channel = supabase
      .channel(`chat_messages_${selectedSession.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `session_id=eq.${selectedSession.id}`,
        },
        (payload) => {
          const newMessage = payload.new as ChatMessage;
          
          // Only add if it's not from admin (to avoid duplicates)
          if (newMessage.sender === 'user') {
            setMessages(prev => {
              // Check if message already exists
              const exists = prev.some(msg => msg.id === newMessage.id);
              if (!exists) {
                return [...prev, newMessage];
              }
              return prev;
            });
            
            // Update sessions list with new message
            setSessions(prev => 
              prev.map(session => 
                session.id === selectedSession.id 
                  ? { ...session, last_message: newMessage.content }
                  : session
              )
            );
            
            scrollToBottom();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedSession]);

  // Setup realtime subscription for new chat sessions
  useEffect(() => {
    const channel = supabase
      .channel('chat_sessions')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_sessions',
        },
        () => {
          // Reload sessions when new session is created
          loadSessions();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Initial load and auto-refresh sessions every 30 seconds
  useEffect(() => {
    loadSessions();
    const interval = setInterval(loadSessions, 30000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex flex-col lg:flex-row h-full bg-background">
      {/* Left Panel - Chat Sessions */}
      <div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-border flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">
              {language === 'en' ? 'Conversations' : 'Đoạn chat'}
            </h2>
            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
              <MoreVertical className="h-4 w-4 text-foreground" />
            </button>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={language === 'en' ? 'Search conversations...' : 'Tìm kiếm đoạn chat...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent text-foreground placeholder-muted-foreground"
            />
          </div>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto max-h-64 lg:max-h-none">
          {filteredSessions.length === 0 ? (
            <div className="p-4 text-center text-muted-foreground">
              <MessageCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>{language === 'en' ? 'No conversations yet' : 'Chưa có đoạn chat nào'}</p>
            </div>
          ) : (
            filteredSessions.map((session) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => handleSessionSelect(session)}
                className={`p-4 border-b border-border cursor-pointer transition-colors ${
                  selectedSession?.id === session.id 
                    ? 'bg-accent/10 border-accent/20' 
                    : 'hover:bg-muted/50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-foreground truncate">
                        {session.user_name}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {formatTime(session.created_at)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {session.user_phone}
                    </p>
                    {session.last_message && (
                      <p className="text-sm text-foreground truncate mt-1">
                        {session.last_message}
                      </p>
                    )}
                  </div>
                  {session.unread_count > 0 && (
                    <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-accent-foreground font-medium">
                        {session.unread_count}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Right Panel - Chat Messages */}
      <div className="flex-1 flex flex-col min-h-0">
        {selectedSession ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {selectedSession.user_name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {language === 'en' ? 'Active' : 'Đang hoạt động'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                    <Video className="h-5 w-5 text-foreground" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                    <Phone className="h-5 w-5 text-foreground" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                    <Info className="h-5 w-5 text-foreground" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'hanie' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender === 'hanie'
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-muted text-foreground'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'hanie' 
                        ? 'text-accent-foreground/70' 
                        : 'text-muted-foreground'
                    }`}>
                      {formatTime(message.sent_at)}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={language === 'en' ? 'Type a message...' : 'Nhập tin nhắn...'}
                  className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent text-foreground placeholder-muted-foreground"
                  style={{ color: 'inherit' }}
                />
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  className="p-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {language === 'en' ? 'Select a conversation' : 'Chọn một đoạn chat'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'en' 
                  ? 'Choose a conversation from the list to start messaging'
                  : 'Chọn một đoạn chat từ danh sách để bắt đầu nhắn tin'
                }
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
