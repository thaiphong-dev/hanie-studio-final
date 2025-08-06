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

    if (userError || !user || user.roles?.name !== 'admin') {
      return res.status(403).json({ error: 'Access denied. Admin role required.' });
    }

    // Get all chat sessions with user info and last message
    const { data: sessions, error: sessionsError } = await supabase
      .from('chat_sessions')
      .select(`
        id,
        user_id,
        created_at,
        users!inner(
          phone,
          profiles!inner(full_name)
        ),
        chat_messages(
          content,
          sent_at,
          sender
        )
      `)
      .order('created_at', { ascending: false });

    if (sessionsError) {
      return res.status(500).json({ error: 'Failed to fetch sessions' });
    }

    // Process sessions to include last message and unread count
    const processedSessions = sessions.map(session => {
      const messages = session.chat_messages || [];
      const lastMessage = messages.length > 0 
        ? messages.sort((a, b) => new Date(b.sent_at).getTime() - new Date(a.sent_at).getTime())[0]
        : null;
      
      const unreadCount = messages.filter(msg => 
        msg.sender === 'user' && 
        new Date(msg.sent_at) > new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
      ).length;

      return {
        id: session.id,
        user_id: session.user_id,
        user_phone: session.users[0]?.phone || 'Unknown',
        user_name: session.users[0]?.profiles?.[0]?.full_name || 'Unknown User',
        created_at: session.created_at,
        last_message: lastMessage?.content || null,
        unread_count: unreadCount
      };
    });

    return res.status(200).json({ sessions: processedSessions });

  } catch (error) {
    console.error('Admin chat sessions error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
} 