import { useQuery } from '@tanstack/react-query';
import axiosClient from '@/lib/axiosClient';

export interface Category {
  id: string;
  code: string;
  name: {
    en: string;
    vi: string;
  };
  description: {
    en: string;
    vi: string;
  };
  duration: number;
  image_url: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface CategoriesResponse {
  categories: Category[];
  total: number;
}

interface UseCategoriesOptions {
  enabled?: boolean;
}

interface UseCategoryOptions {
  id: string;
  enabled?: boolean;
}

export const useCategories = ({ enabled = true }: UseCategoriesOptions = {}) => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async (): Promise<CategoriesResponse> => {
      const response = await axiosClient.get('/api/categories');
      return response.data.data;
    },
    enabled,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
};

export const useCategory = ({ id, enabled = true }: UseCategoryOptions) => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: async (): Promise<Category> => {
      const response = await axiosClient.get(`/api/categories?id=${id}`);
      return response.data.data;
    },
    enabled: enabled && !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
};

// Helper function to get category name by language
export const getCategoryName = (category: Category, language: 'en' | 'vi'): string => {
  return category.name[language] || category.name.en || '';
};

// Helper function to get category description by language
export const getCategoryDescription = (category: Category, language: 'en' | 'vi'): string => {
  return category.description[language] || category.description.en || '';
}; 