import type { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabaseClient';
import { sendApiResponse } from '@/lib/apiResponse';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return sendApiResponse(res, {
      success: false,
      data: null,
      error: 'Method not allowed',
      message: 'Method not allowed',
      status: 405
    });
  }

  try {
    const { id } = req.query;

    if (id) {
      // Get specific category by ID
      const { data, error } = await supabase.rpc('get_category_by_id', {
        p_category_id: id as string
      });

      if (error) {
        console.error('Error fetching category:', error);
        return sendApiResponse(res, {
          success: false,
          data: null,
          error: error.message,
          message: 'Failed to fetch category',
          status: 500
        });
      }

      if (!data || data.length === 0) {
        return sendApiResponse(res, {
          success: false,
          data: null,
          error: 'Category not found',
          message: 'Category not found',
          status: 404
        });
      }

      return sendApiResponse(res, {
        success: true,
        data: data[0],
        error: null,
        message: 'Category fetched successfully',
        status: 200
      });
    } else {
      // Get all active categories
      const { data, error } = await supabase.rpc('get_active_categories');

      if (error) {
        console.error('Error fetching categories:', error);
        return sendApiResponse(res, {
          success: false,
          data: null,
          error: error.message,
          message: 'Failed to fetch categories',
          status: 500
        });
      }

      return sendApiResponse(res, {
        success: true,
        data: {
          categories: data || [],
          total: data?.length || 0
        },
        error: null,
        message: 'Categories fetched successfully',
        status: 200
      });
    }

  } catch (error) {
    console.error('Error in categories API:', error);
    return sendApiResponse(res, {
      success: false,
      data: null,
      error: 'Failed to fetch categories',
      message: 'Failed to fetch categories',
      status: 500
    });
  }
} 