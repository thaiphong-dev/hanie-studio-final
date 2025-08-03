'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, User, Menu, Globe, Sun, Moon } from 'lucide-react';
import { useLogout } from '@/hooks/useAuth';
import { useAuth } from '@/stores/authStore';
import { useStore } from '@/stores/useStore';
import { type Language, type Theme } from '@/stores/useStore';

interface HeaderProps {
  className?: string;
}

// Theme Switcher Component
const ThemeSwitcher = ({ theme, setTheme }: { theme: Theme; setTheme: (theme: Theme) => void }) => {
  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors duration-200"
      title={theme === 'light' ? 'Chuyển sang Dark Mode' : 'Chuyển sang Light Mode'}
    >
      {theme === 'light' ? (
        <Moon className="h-5 w-5 text-accent" />
      ) : (
        <Sun className="h-5 w-5 text-accent" />
      )}
    </button>
  );
};

// Language Switcher Component with better UX
const LanguageSwitcher = ({ language, setLanguage }: { language: Language; setLanguage: (lang: Language) => void }) => {
  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'vi' : 'en');
  }, [language, setLanguage]);

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors duration-200"
      title={language === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English'}
    >
      <Globe className="h-4 w-4 text-accent" />
      <span className="text-sm font-medium text-accent">
        {language === 'en' ? 'EN' : 'VI'}
      </span>
    </button>
  );
};

// Phone Info Component
const PhoneInfo = () => (
  <div className="hidden md:flex items-center space-x-2 text-foreground">
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
    <span className="text-sm font-medium">0967.273.066</span>
  </div>
);

// Navigation Links Component
const NavigationLinks = ({ language }: { language: Language }) => (
  <nav className="hidden lg:flex items-center space-x-8">
    <Link href="/" className="text-foreground hover:text-accent transition-colors font-medium">
      {language === 'en' ? 'Home' : 'Trang Chủ'}
    </Link>
    <Link href="/services" className="text-foreground hover:text-accent transition-colors font-medium">
      {language === 'en' ? 'Services' : 'Dịch Vụ'}
    </Link>
    <Link href="/gallery" className="text-foreground hover:text-accent transition-colors font-medium">
      {language === 'en' ? 'Gallery' : 'Bộ Sưu Tập'}
    </Link>
    <Link href="/about" className="text-foreground hover:text-accent transition-colors font-medium">
      {language === 'en' ? 'About' : 'Giới Thiệu'}
    </Link>
    <Link href="/contact" className="text-foreground hover:text-accent transition-colors font-medium">
      {language === 'en' ? 'Contact' : 'Liên Hệ'}
    </Link>
  </nav>
);

// Booking Button Component
const BookingButton = ({ language }: { language: Language }) => (
  <Link
    href="/booking"
    className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
  >
    {language === 'en' ? 'Book Now' : 'Đặt Lịch'}
  </Link>
);

// User Dropdown Component
const UserDropdown = ({ 
  isAuthenticated, 
  language, 
  onLogout 
}: { 
  isAuthenticated: boolean; 
  language: Language; 
  onLogout: () => void;
}) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="flex items-center space-x-4">
        <Link
          href="/login"
          className="text-foreground hover:text-accent transition-colors font-medium"
        >
          {language === 'en' ? 'Login' : 'Đăng Nhập'}
        </Link>
        <Link
          href="/register"
          className="bg-accent/10 text-accent px-4 py-2 rounded-lg hover:bg-accent/20 transition-colors font-medium"
        >
          {language === 'en' ? 'Register' : 'Đăng Ký'}
        </Link>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-foreground hover:text-accent transition-colors font-medium"
      >
        <User className="h-5 w-5" />
        <span className="hidden sm:inline">
          {user?.fullName || (language === 'en' ? 'Account' : 'Tài Khoản')}
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg py-2 z-50">
          <Link
            href="/me"
            className="block px-4 py-2 text-foreground hover:bg-accent/10 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            {language === 'en' ? 'My Account' : 'Tài Khoản Của Tôi'}
          </Link>
          <button
            onClick={() => {
              onLogout();
              setIsOpen(false);
            }}
            className="block w-full text-left px-4 py-2 text-foreground hover:bg-accent/10 transition-colors"
          >
            {language === 'en' ? 'Logout' : 'Đăng Xuất'}
          </button>
        </div>
      )}
    </div>
  );
};

// Main component
export default function SiteHeader({ className }: HeaderProps) {
  const { isAuthenticated } = useAuth();
  const { language, setLanguage, theme, setTheme } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { mutate: logout } = useLogout();

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  const handleMobileMenuToggle = useCallback(() => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }, [isMobileMenuOpen]);

  return (
    <header className={`sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border shadow-sm ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Made Bigger */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <img
                src={theme === 'light' ? '/hanie-light.png' : '/hanie-dark.png'}
                alt="Hanie Studio"
                className="h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            <NavigationLinks language={language} />
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <PhoneInfo />
            <LanguageSwitcher language={language} setLanguage={setLanguage} />
            <ThemeSwitcher theme={theme} setTheme={setTheme} />
            <UserDropdown 
              isAuthenticated={isAuthenticated} 
              language={language}
              onLogout={handleLogout}
            />
            <BookingButton language={language} />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <LanguageSwitcher language={language} setLanguage={setLanguage} />
            <ThemeSwitcher theme={theme} setTheme={setTheme} />
            <button
              onClick={handleMobileMenuToggle}
              className="p-2 rounded-md hover:bg-accent/10 transition-colors"
            >
              <Menu className="h-6 w-6 text-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <div className="px-4 py-6 space-y-4">
            <NavigationLinks language={language} />
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <PhoneInfo />
            </div>
            <div className="pt-4 border-t border-border">
              <BookingButton language={language} />
            </div>
            <div className="pt-4 border-t border-border">
              <UserDropdown 
                isAuthenticated={isAuthenticated} 
                language={language}
                onLogout={handleLogout}
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
