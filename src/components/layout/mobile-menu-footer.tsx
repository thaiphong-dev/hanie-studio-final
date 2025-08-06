'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/stores/useStore';
import { useAuth } from '@/stores/authStore';
import { 
  Home, 
  Sparkles, 
  Image, 
  Info, 
  Phone, 
  Calendar, 
  User, 
  ChevronUp, 
  Globe,
  Settings,
  Sun,
  Moon,
  Heart
} from 'lucide-react';
import Link from 'next/link';

interface MobileMenuFooterProps {
  className?: string;
}

const MobileMenuFooter: React.FC<MobileMenuFooterProps> = ({ className }) => {
  const { isAuthenticated } = useAuth();
  const { language, setLanguage, theme, setTheme } = useStore();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  // Scroll handling with debounce and auto-show
  useEffect(() => {
    let scrollTimeoutId: NodeJS.Timeout | undefined;
    let autoShowTimeoutId: NodeJS.Timeout | undefined;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Set scrolling state
      setIsScrolling(true);
      
      // Hide menu when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsExpanded(false); // Always collapse when hiding
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
      
      // Clear previous timeouts
      if (scrollTimeoutId) {
        clearTimeout(scrollTimeoutId);
      }
      if (autoShowTimeoutId) {
        clearTimeout(autoShowTimeoutId);
      }
      
      // Set timeout to stop scrolling state
      scrollTimeoutId = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
      
      // Auto-show menu after 1 second of scroll stop
      autoShowTimeoutId = setTimeout(() => {
        if (!isScrolling && !isVisible) {
          setIsVisible(true);
          // Reset to default state (collapsed)
          setIsExpanded(false);
        }
      }, 1000);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutId) {
        clearTimeout(scrollTimeoutId);
      }
      if (autoShowTimeoutId) {
        clearTimeout(autoShowTimeoutId);
      }
    };
  }, [lastScrollY, isScrolling, isVisible]);

  // Handle click outside to collapse
  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (footerRef.current && !footerRef.current.contains(event.target as Node)) {
      setIsExpanded(false);
    }
  }, []);

  // Handle escape key to collapse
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
  
  const mainMenuItems = [
    {
      icon: Home,
      label: language === 'en' ? 'Home' : 'Trang Chủ',
      href: '/',
    },
    {
      icon: Sparkles,
      label: language === 'en' ? 'Services' : 'Dịch Vụ',
      href: '/services',
    },
    {
      icon: Image,
      label: language === 'en' ? 'Gallery' : 'Bộ Sưu Tập',
      href: '/gallery',
    },
    {
      icon: Info,
      label: language === 'en' ? 'About' : 'Giới Thiệu',
      href: '/about',
    },
    {
      icon: Phone,
      label: language === 'en' ? 'Contact' : 'Liên Hệ',
      href: '/contact',
    }
  ];

  const quickActions = [
    {
      icon: Calendar,
      label: language === 'en' ? 'Book Now' : 'Đặt Lịch',
      href: '/booking',
      color: 'text-white',
      bgColor: 'bg-gradient-to-r from-rose-400 to-pink-400',
      hoverBg: 'hover:from-rose-500 hover:to-pink-500'
    },
    {
      icon: User,
      label: isAuthenticated 
        ? (language === 'en' ? 'My Account' : 'Tài Khoản')
        : (language === 'en' ? 'Login' : 'Đăng Nhập'),
      href: isAuthenticated ? '/me' : '/login',
      color: 'text-white',
      bgColor: 'bg-gradient-to-r from-indigo-400 to-purple-400',
      hoverBg: 'hover:from-indigo-500 hover:to-pink-500'
    }
  ];

  const menuOptions = [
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
    },
    {
      icon: Heart,
      label: language === 'en' ? 'Favorites' : 'Yêu Thích',
      href: '/favorites',
    },
    {
      icon: Settings,
      label: language === 'en' ? 'Settings' : 'Cài Đặt',
      href: '/settings',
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
              {mainMenuItems.map((item, index) => (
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
                    className="flex flex-col items-center p-2 rounded-xl transition-all duration-200 group"
                    title={item.label}
                  >
                    <div className={`p-2 rounded-full bg-accent/10 group-hover:scale-110 transition-transform duration-200`}>
                      <item.icon className={`h-5 w-5 text-accent group-hover:scale-110 transition-transform duration-200`} />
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
                  {/* Quick Actions */}
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-foreground mb-2 px-2">
                      {language === 'en' ? 'Quick Actions' : 'Thao Tác Nhanh'}
                    </h3>
                    <div className="flex space-x-2">
                      {quickActions.map((action, index) => (
                        <motion.div
                          key={action.href}
                          initial={{ x: 50, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ 
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 300,
                            damping: 20
                          }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1"
                        >
                          <Link
                            href={action.href}
                            className={`flex items-center justify-center space-x-2 p-3 rounded-xl ${action.bgColor} ${action.hoverBg} transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1`}
                          >
                            <action.icon className="h-4 w-4 text-white" />
                            <span className="text-white font-semibold text-xs">
                              {action.label}
                            </span>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>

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

                  {/* Phone Number */}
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
                    <div className="flex items-center justify-center space-x-2 p-2 rounded-xl bg-accent/10">
                      <div className="p-1.5 rounded-full bg-accent">
                        <Phone className="h-3.5 w-3.5 text-accent-foreground" />
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        0967.273.066
                      </span>
                    </div>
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

export default MobileMenuFooter; 