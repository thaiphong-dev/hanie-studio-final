import { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabaseClient';
import { jwtVerify } from '@/utils/jwt';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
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

    const { session_id, content } = req.body;

    if (!content || typeof content !== 'string') {
      return res.status(400).json({ error: 'Message content is required' });
    }

    if (!session_id || typeof session_id !== 'string') {
      return res.status(400).json({ error: 'Session ID is required' });
    }

    // Check if user is admin
    const { data: user, error: userError } = await supabase
      .from('users')
      .select(`
        id,
        role_id,
        roles!inner(name)
      `)
      .eq('id', decoded.sub)
      .single();

    if (userError || !user || user.roles.name !== 'admin') {
      return res.status(403).json({ error: 'Access denied. Admin role required.' });
    }

    // Insert admin message
    const { data: message, error: messageError } = await supabase
      .from('chat_messages')
      .insert([{
        session_id: session_id,
        sender: 'hanie',
        sender_name: 'Hanie Studio',
        content: content.trim()
      }])
      .select('*')
      .single();

    if (messageError) {
      return res.status(500).json({ error: 'Failed to send message' });
    }

    return res.status(200).json({ message });

  } catch (error) {
    console.error('Admin send message error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
} 