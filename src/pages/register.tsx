'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useRegister } from '@/hooks/useAuth';
import { useAuth } from '@/stores/authStore';
import { Eye, EyeOff, Phone, Lock, User, MapPin } from 'lucide-react';

// Types
interface RegisterFormData {
  phone: string;
  password: string;
  full_name: string;
  address: string;
}

// Components
const Logo = () => (
  <div className="flex justify-center">
    <img
      className="h-12 w-auto"
      src="/hanie-logo.png"
      alt="Hanie Studio"
    />
  </div>
);

const FormField = ({ 
  label, 
  type, 
  name, 
  value, 
  onChange, 
  placeholder, 
  icon: Icon,
  required = false,
  showPasswordToggle = false,
  onTogglePassword
}: {
  label: string;
  type: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
  required?: boolean;
  showPasswordToggle?: boolean;
  onTogglePassword?: () => void;
}) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <div className="mt-1 relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon className="h-5 w-5 text-gray-400" />
      </div>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={name === 'phone' ? 'tel' : name === 'full_name' ? 'name' : 'street-address'}
        required={required}
        value={value}
        onChange={onChange}
        className="appearance-none block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
        placeholder={placeholder}
      />
      {showPasswordToggle && onTogglePassword && (
        <button
          type="button"
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
          onClick={onTogglePassword}
        >
          {type === 'password' ? (
            <EyeOff className="h-5 w-5 text-gray-400" />
          ) : (
            <Eye className="h-5 w-5 text-gray-400" />
          )}
        </button>
      )}
    </div>
  </div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="rounded-md bg-red-50 p-4">
    <div className="flex">
      <div className="ml-3">
        <h3 className="text-sm font-medium text-red-800">
          Đăng ký thất bại
        </h3>
        <div className="mt-2 text-sm text-red-700">
          {message}
        </div>
      </div>
    </div>
  </div>
);

const SubmitButton = ({ isLoading }: { isLoading: boolean }) => (
  <button
    type="submit"
    disabled={isLoading}
    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
  >
    {isLoading ? 'Đang đăng ký...' : 'Đăng ký'}
  </button>
);

const Divider = () => (
  <div className="relative">
    <div className="absolute inset-0 flex items-center">
      <div className="w-full border-t border-gray-300" />
    </div>
    <div className="relative flex justify-center text-sm">
      <span className="px-2 bg-white text-gray-500">Đã có tài khoản?</span>
    </div>
  </div>
);

// Main component
export default function RegisterPage() {
  const router = useRouter();
  const { mutateAsync: register, isPending: isLoading, error } = useRegister();
  const { isAuthenticated } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<RegisterFormData>({
    phone: '',
    password: '',
    full_name: '',
    address: ''
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const returnUrl = router.query.returnUrl as string;
      if (returnUrl) {
        router.push(returnUrl);
      } else {
        router.push('/');
      }
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await register(formData);
      
      if (result.success) {
        router.push('/login?message=registration_success');
      }
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Logo />
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Đăng ký tài khoản mới
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Hoặc{' '}
          <Link href="/login" className="font-medium text-primary hover:text-primary/80">
            đăng nhập nếu đã có tài khoản
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <FormField
              label="Họ và tên"
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleInputChange}
              placeholder="Nhập họ và tên"
              icon={User}
              required
            />

            <FormField
              label="Số điện thoại"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Nhập số điện thoại"
              icon={Phone}
              required
            />

            <FormField
              label="Địa chỉ"
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Nhập địa chỉ (không bắt buộc)"
              icon={MapPin}
            />

            <FormField
              label="Mật khẩu"
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Nhập mật khẩu (ít nhất 6 ký tự)"
              icon={Lock}
              required
              showPasswordToggle
              onTogglePassword={togglePasswordVisibility}
            />

            {error && (
              <ErrorMessage message="Có lỗi xảy ra khi đăng ký" />
            )}

            <SubmitButton isLoading={isLoading} />
          </form>

          <div className="mt-6">
            <Divider />

            <div className="mt-6">
              <Link href="/login">
                <button className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
                  Đăng nhập ngay
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
