'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Users, 
  Calendar, 
  Settings, 
  BarChart3, 
  FileText,
  Menu,
  X,
  LogOut,
  User
} from 'lucide-react';
import { useAuth } from '@/stores/authStore';
import { useStore } from '@/stores/useStore';
import Link from 'next/link';
import AdminMobileFooter from './admin-mobile-footer';

interface AdminLayoutProps {
  children: React.ReactNode;
  currentPage: string;
}

const adminMenuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: BarChart3,
    href: '/admin',
    description: 'Overview and statistics'
  },
  {
    id: 'chat',
    label: 'Chat Management',
    icon: MessageCircle,
    href: '/admin/chat',
    description: 'Customer conversations'
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: Users,
    href: '/admin/customers',
    description: 'Customer management'
  },
  {
    id: 'appointments',
    label: 'Appointments',
    icon: Calendar,
    href: '/admin/appointments',
    description: 'Booking management'
  },
  {
    id: 'services',
    label: 'Services',
    icon: FileText,
    href: '/admin/services',
    description: 'Service management'
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    href: '/admin/settings',
    description: 'System configuration'
  }
];

export function AdminLayout({ children, currentPage }: AdminLayoutProps) {
  const router = useRouter();
  const { user, clearUser } = useAuth();
  const { language } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false); // Default to false on mobile

  const handleLogout = () => {
    clearUser();
    router.push('/login');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Hidden on mobile, visible on desktop */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed lg:static inset-y-0 left-0 z-50 w-80 bg-background border-r border-border lg:translate-x-0 hidden lg:flex"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <img
                src="/hanie-logo.png"
                alt="Hanie Studio"
                className="h-8 w-8"
              />
              <div>
                <h1 className="text-lg font-bold text-foreground">Admin Panel</h1>
                <p className="text-sm text-muted-foreground">Hanie Studio</p>
              </div>
            </div>
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="h-5 w-5 text-foreground" />
            </button>
          </div>

          {/* User Info */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <User className="h-5 w-5 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {user?.fullName || 'Admin User'}
                </p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-4 space-y-2">
            {adminMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-accent text-accent-foreground shadow-sm'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${
                    isActive ? 'text-accent-foreground' : 'text-muted-foreground group-hover:text-foreground'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 w-full p-3 rounded-lg text-foreground hover:bg-muted transition-colors"
            >
              <LogOut className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium">
                {language === 'en' ? 'Sign Out' : 'Đăng Xuất'}
              </span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Top Bar - Hidden on mobile, visible on desktop */}
        <header className="bg-background border-b border-border p-4 hidden lg:block">
          <div className="flex items-center justify-between">
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Menu className="h-5 w-5 text-foreground" />
            </button>
            
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-foreground">
                {adminMenuItems.find(item => item.id === currentPage)?.label || 'Admin'}
              </h2>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-hidden pb-20 lg:pb-0">
          {children}
        </main>

        {/* Mobile Footer - Only visible on mobile */}
        <div className="lg:hidden">
          <AdminMobileFooter currentPage={currentPage} />
        </div>
      </div>
    </div>
  );
} 