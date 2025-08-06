// lib/axiosClient.ts
import axios from 'axios';
import { useAuthStore } from '@/stores/authStore';

// Flag to prevent infinite loops
let isLoggingOut = false;

// Function to reset logout flag (useful for testing)
export const resetLogoutFlag = () => {
  isLoggingOut = false;
};

// Create axios instance
const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
axiosClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
axiosClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // If error is 401 and we haven't tried to refresh yet
    if (error.response?.status === 401 && !originalRequest._retry && !isLoggingOut) {
      originalRequest._retry = true;

      try {
        console.log('Token expired, attempting to refresh...');
        
        // Try to refresh the token
        const refreshResponse = await axios.post('/api/auth/refresh', {}, {
          withCredentials: true, // Important for cookies
        });

        if (refreshResponse.data.success) {
          const { accessToken, user } = refreshResponse.data.data;
          
          console.log('Token refreshed successfully');
          
          // Update token in localStorage
          if (typeof window !== 'undefined') {
            localStorage.setItem('accessToken', accessToken);
            if (user) {
              localStorage.setItem('user', JSON.stringify(user));
            }
          }

          // Update the original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          
          // Retry the original request
          return axiosClient(originalRequest);
        } else {
          throw new Error('Refresh token response not successful');
        }
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError);
        
        // Prevent infinite loops
        if (isLoggingOut) {
          return Promise.reject(error);
        }
        
        isLoggingOut = true;
        
        // Clear auth data and redirect to login
        if (typeof window !== 'undefined') {
          // Clear localStorage
          localStorage.removeItem('accessToken');
          localStorage.removeItem('user');
          localStorage.removeItem('auth-storage');
          
          // Clear Zustand state by dispatching to store
          useAuthStore.getState().clearUser();
          
          console.log('User logged out due to token expiration');
          
          // Force logout by redirecting to login
          window.location.href = '/login';
        }
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
