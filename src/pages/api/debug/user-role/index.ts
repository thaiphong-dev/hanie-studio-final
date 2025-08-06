import { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabaseClient';
import { jwtVerify } from '@/utils/jwt';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Get user from JWT token
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    let decoded;
    try {
      decoded = jwtVerify(token);
      if (!decoded || !decoded.sub) {
        return res.status(401).json({ error: 'Invalid token structure' });
      }
    } catch (jwtError) {
      console.error('JWT verification failed:', jwtError);
      return res.status(401).json({ 
        error: 'Token verification failed',
        details: jwtError instanceof Error ? jwtError.message : 'Unknown JWT error'
      });
    }

    console.log('Debug user role for user:', decoded.sub);

    // Get user with role info
    const { data: user, error: userError } = await supabase
      .from('users')
      .select(`
        id,
        phone,
        role_id,
        roles(
          id,
          name
        )
      `)
      .eq('id', decoded.sub)
      .single();

    if (userError) {
      console.error('User query error:', userError);
      return res.status(500).json({ 
        error: 'Failed to fetch user',
        details: userError.message
      });
    }

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('User data:', user);

    return res.status(200).json({
      user: {
        id: user.id,
        phone: user.phone,
        role_id: user.role_id,
        roles: user.roles,
        isAdmin: user.roles?.name === 'admin'
      },
      token: {
        sub: decoded.sub,
        role: decoded.role,
        iat: decoded.iat,
        exp: decoded.exp
      }
    });

  } catch (error) {
    console.error('Debug user role error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
} 