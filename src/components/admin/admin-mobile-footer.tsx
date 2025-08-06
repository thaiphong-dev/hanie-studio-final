'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/stores/useStore';
import { useAuth } from '@/stores/authStore';
import { 
  BarChart3, 
  MessageCircle, 
  Users, 
  Calendar, 
  FileText,
  Settings,
  ChevronUp, 
  Globe,
  Sun,
  Moon,
  LogOut
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface AdminMobileFooterProps {
  className?: string;
  currentPage: string;
}

const AdminMobileFooter: React.FC<AdminMobileFooterProps> = ({ className, currentPage }) => {
  const { clearUser } = useAuth();
  const { language, setLanguage, theme, setTheme } = useStore();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  // Scroll handling
  useEffect(() => {
    let scrollTimeoutId: NodeJS.Timeout | undefined;
    let autoShowTimeoutId: NodeJS.Timeout | undefined;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolling(true);
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsExpanded(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
      
      if (scrollTimeoutId) clearTimeout(scrollTimeoutId);
      if (autoShowTimeoutId) clearTimeout(autoShowTimeoutId);
      
      scrollTimeoutId = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
      
      autoShowTimeoutId = setTimeout(() => {
        if (!isScrolling && !isVisible) {
          setIsVisible(true);
          setIsExpanded(false);
        }
      }, 1000);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutId) clearTimeout(scrollTimeoutId);
      if (autoShowTimeoutId) clearTimeout(autoShowTimeoutId);
    };
  }, [lastScrollY, isScrolling, isVisible]);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (footerRef.current && !footerRef.current.contains(event.target as Node)) {
      setIsExpanded(false);
    }
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsExpanded(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleClickOutside, handleKeyDown]);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'vi' : 'en');
  }, [language, setLanguage]);
  
  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  const handleLogout = () => {
    clearUser();
    router.push('/login');
  };
  
  const adminMenuItems = [
    {
      icon: BarChart3,
      label: language === 'en' ? 'Dashboard' : 'Tổng Quan',
      href: '/admin',
      id: 'dashboard'
    },
    {
      icon: MessageCircle,
      label: language === 'en' ? 'Chat' : 'Trò Chuyện',
      href: '/admin/chat',
      id: 'chat'
    },
    {
      icon: Users,
      label: language === 'en' ? 'Customers' : 'Khách Hàng',
      href: '/admin/customers',
      id: 'customers'
    },
    {
      icon: Calendar,
      label: language === 'en' ? 'Bookings' : 'Đặt Lịch',
      href: '/admin/appointments',
      id: 'appointments'
    },
    {
      icon: FileText,
      label: language === 'en' ? 'Services' : 'Dịch Vụ',
      href: '/admin/services',
      id: 'services'
    }
  ];

  const menuOptions = [
    {
      icon: Settings,
      label: language === 'en' ? 'Settings' : 'Cài Đặt',
      href: '/admin/settings',
    },
    {
      icon: Globe,
      label: language === 'en' ? 'Language' : 'Ngôn Ngữ',
      action: toggleLanguage,
      badge: language === 'en' ? 'VI' : 'EN'
    },
    {
      icon: theme === 'light' ? Moon : Sun,
      label: language === 'en' ? 'Theme' : 'Giao Diện',
      action: toggleTheme,
      badge: theme === 'light' ? '🌙' : '☀️'
    }
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={footerRef}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 30,
            duration: 0.3
          }}
          className={`fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border shadow-2xl ${className}`}
        >
          {/* Main Navigation Bar */}
          <div className="px-3 py-3">
            <div className="flex items-center justify-around">
              {adminMenuItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="flex flex-col items-center"
                >
                  <Link
                    href={item.href}
                    className={`flex flex-col items-center p-2 rounded-xl transition-all duration-200 group ${
                      currentPage === item.id ? 'bg-accent/20' : ''
                    }`}
                    title={item.label}
                  >
                    <div className={`p-2 rounded-full transition-transform duration-200 ${
                      currentPage === item.id 
                        ? 'bg-accent scale-110' 
                        : 'bg-accent/10 group-hover:scale-110'
                    }`}>
                      <item.icon className={`h-5 w-5 transition-transform duration-200 ${
                        currentPage === item.id 
                          ? 'text-accent-foreground' 
                          : 'text-accent group-hover:scale-110'
                      }`} />
                    </div>
                  </Link>
                </motion.div>
              ))}
              
              {/* Menu Button */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  delay: 0.5,
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                }}
                whileTap={{ scale: 0.9 }}
                className="flex flex-col items-center"
              >
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex flex-col items-center p-2 rounded-xl transition-all duration-200 group"
                  title={language === 'en' ? 'More Options' : 'Thêm Tùy Chọn'}
                >
                  <motion.div 
                    className="p-2 rounded-full bg-accent group-hover:scale-110 transition-transform duration-200"
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <ChevronUp className="h-5 w-5 text-accent-foreground group-hover:scale-110 transition-transform duration-200" />
                  </motion.div>
                </button>
              </motion.div>
            </div>
          </div>

          {/* Expanded Menu */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ 
                  duration: 0.4, 
                  ease: "easeInOut",
                  type: "spring",
                  stiffness: 200,
                  damping: 25
                }}
                className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-md"
              >
                <div className="px-4 py-4">
                  {/* Menu Options */}
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-foreground mb-2 px-2">
                      {language === 'en' ? 'Menu Options' : 'Tùy Chọn Menu'}
                    </h3>
                    <div className="space-y-1">
                      {menuOptions.map((option, index) => (
                        <motion.div
                          key={option.label}
                          initial={{ x: -50, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ 
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 300,
                            damping: 20
                          }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {option.action ? (
                            <button
                              onClick={option.action}
                              className={`w-full flex items-center justify-between p-2 rounded-xl bg-accent/10 hover:bg-accent/20 transition-all duration-200 group`}
                            >
                              <div className="flex items-center space-x-2">
                                <div className={`p-1.5 rounded-full bg-accent/20 group-hover:scale-110 transition-transform duration-200`}>
                                  <option.icon className={`h-3.5 w-3.5 text-accent`} />
                                </div>
                                <span className="font-medium text-foreground group-hover:text-accent transition-colors text-sm">
                                  {option.label}
                                </span>
                              </div>
                              {option.badge && (
                                <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs font-bold rounded-full">
                                  {option.badge}
                                </span>
                              )}
                            </button>
                          ) : (
                            <Link
                              href={option.href!}
                              className={`w-full flex items-center justify-between p-2 rounded-xl bg-accent/10 hover:bg-accent/20 transition-all duration-200 group`}
                            >
                              <div className="flex items-center space-x-2">
                                <div className={`p-1.5 rounded-full bg-accent/20 group-hover:scale-110 transition-transform duration-200`}>
                                  <option.icon className={`h-3.5 w-3.5 text-accent`} />
                                </div>
                                <span className="font-medium text-foreground group-hover:text-accent transition-colors text-sm">
                                  {option.label}
                                </span>
                              </div>
                            </Link>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Logout Section */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ 
                      delay: 0.4,
                      type: "spring",
                      stiffness: 300,
                      damping: 20
                    }}
                    className="pt-3 border-t border-border"
                  >
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center space-x-2 p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 transition-all duration-200 group"
                    >
                      <div className="p-1.5 rounded-full bg-red-500/20 group-hover:scale-110 transition-transform duration-200">
                        <LogOut className="h-3.5 w-3.5 text-red-500" />
                      </div>
                      <span className="font-medium text-red-500 group-hover:text-red-600 transition-colors text-sm">
                        {language === 'en' ? 'Sign Out' : 'Đăng Xuất'}
                      </span>
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdminMobileFooter; 