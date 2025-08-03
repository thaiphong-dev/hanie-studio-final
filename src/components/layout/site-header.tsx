'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ChevronDown, User, LogOut } from 'lucide-react';
import { useLogout } from '@/hooks/useAuth';
import { useAuth } from '@/stores/authStore';
import { cn } from '@/lib/utils';

// Types
interface HeaderProps {
  className?: string;
}

// Components
const Logo = () => (
  <Link href="/" className="flex items-center">
    <img
      className="h-8 w-auto"
      src="/hanie-logo.png"
      alt="Hanie Studio"
    />
  </Link>
);

const NavigationLinks = () => {
  const links = [
    { href: '/', label: 'Trang Chủ' },
    { href: '/services', label: 'Dịch Vụ' },
    { href: '/gallery', label: 'Bộ Sưu Tập' },
    { href: '/about', label: 'Giới Thiệu' },
    { href: '/contact', label: 'Liên Hệ' },
  ];

  return (
    <nav className="hidden md:flex space-x-8">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

const PhoneInfo = () => (
  <div className="hidden md:flex items-center space-x-2 text-gray-700">
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
    <span className="text-sm font-medium">0967.273.066</span>
  </div>
);

const BookingButton = () => (
  <Link href="/booking">
    <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
      Đặt Lịch
    </button>
  </Link>
);

const UserDropdown = ({ isOpen, onToggle, onClose }: {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) => {
  const { user } = useAuth();
  const { mutateAsync: logout } = useLogout();
  const router = useRouter();

  const handleLogout = useCallback(async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, [logout, router]);

  const getDisplayName = () => {
    if (user?.fullName) return user.fullName;
    if (user?.phone) return user.phone;
    return 'Tài khoản';
  };

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        <User className="h-4 w-4" />
        <span>{getDisplayName()}</span>
        <ChevronDown className={cn(
          "h-4 w-4 transition-transform",
          isOpen && "rotate-180"
        )} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
          <Link
            href="/me"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={onClose}
          >
            Tài khoản của tôi
          </Link>
          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors flex items-center space-x-2"
          >
            <LogOut className="h-4 w-4" />
            <span>Đăng xuất</span>
          </button>
        </div>
      )}
    </div>
  );
};

const AuthDropdown = ({ isOpen, onToggle, onClose }: {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) => (
  <div className="relative">
    <button
      onClick={onToggle}
      className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
    >
      <User className="h-4 w-4" />
      <span>Đăng nhập/Đăng ký</span>
      <ChevronDown className={cn(
        "h-4 w-4 transition-transform",
        isOpen && "rotate-180"
      )} />
    </button>

    {isOpen && (
      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
        <Link
          href="/login"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
          onClick={onClose}
        >
          Đăng nhập
        </Link>
        <Link
          href="/register"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
          onClick={onClose}
        >
          Đăng ký
        </Link>
      </div>
    )}
  </div>
);

// Main component
export default function SiteHeader({ className }: HeaderProps) {
  const { isAuthenticated } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleDropdownToggle = useCallback(() => {
    setIsDropdownOpen(prev => !prev);
  }, []);

  const handleDropdownClose = useCallback(() => {
    setIsDropdownOpen(false);
  }, []);

  const handleOutsideClick = useCallback(() => {
    setIsDropdownOpen(false);
  }, []);

  return (
    <header className={cn(
      "bg-white shadow-sm border-b border-gray-200",
      className
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Logo />
          <NavigationLinks />

          <div className="flex items-center space-x-4">
            <PhoneInfo />
            
            {isAuthenticated ? (
              <UserDropdown
                isOpen={isDropdownOpen}
                onToggle={handleDropdownToggle}
                onClose={handleDropdownClose}
              />
            ) : (
              <AuthDropdown
                isOpen={isDropdownOpen}
                onToggle={handleDropdownToggle}
                onClose={handleDropdownClose}
              />
            )}

            <BookingButton />
          </div>
        </div>
      </div>

      {/* Close dropdown when clicking outside */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={handleOutsideClick}
        />
      )}
    </header>
  );
}
