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

    const { session_id } = req.query;

    if (!session_id || typeof session_id !== 'string') {
      return res.status(400).json({ error: 'Session ID is required' });
    }

    console.log('Admin fetching messages for session:', session_id, 'admin:', decoded.sub);

    // Check if user is admin
    const { data: user, error: userError } = await supabase
      .from('users')
      .select(`
        id,
        role_id,
        roles(name)
      `)
      .eq('id', decoded.sub)
      .single();

    if (userError || !user) {
      return res.status(403).json({ error: 'Access denied. User not found.' });
    }

    // Check if user has admin role
    const isAdmin = user.roles && typeof user.roles === 'object' && 'name' in user.roles && user.roles.name === 'admin';
    if (!isAdmin) {
      return res.status(403).json({ error: 'Access denied. Admin role required.' });
    }

    // Verify session exists (admin can view any session)
    const { data: sessionData, error: sessionError } = await supabase
      .from('chat_sessions')
      .select('id, user_id')
      .eq('id', session_id)
      .single();

    if (sessionError) {
      console.error('Session verification error:', sessionError);
      if (sessionError.code === 'PGRST116') {
        return res.status(404).json({ error: 'Session not found' });
      }
      return res.status(500).json({ 
        error: 'Database error',
        details: sessionError.message
      });
    }

    if (!sessionData) {
      return res.status(404).json({ error: 'Session not found' });
    }

    // Get messages for this session (admin can view any session)
    const { data: messages, error: messagesError } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('session_id', session_id)
      .order('sent_at', { ascending: true });

    if (messagesError) {
      console.error('Failed to fetch messages:', messagesError);
      return res.status(500).json({ 
        error: 'Failed to fetch messages',
        details: messagesError.message
      });
    }

    console.log('Admin successfully fetched', messages?.length || 0, 'messages for session:', session_id);
    return res.status(200).json({ messages: messages || [] });

  } catch (error) {
    console.error('Admin chat messages error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
} 