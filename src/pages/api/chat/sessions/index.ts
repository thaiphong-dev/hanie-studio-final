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

    const userId = decoded.sub;
    console.log('Processing request for user:', userId);

    // Check if user has existing chat session
    const { data: existingSession, error: sessionError } = await supabase
      .from('chat_sessions')
      .select('id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (sessionError) {
      console.error('Database error when checking existing session:', sessionError);
      
      if (sessionError.code === 'PGRST116') {
        // No session found, create new one
        console.log('No existing session found, creating new session for user:', userId);
        
        const { data: newSession, error: createError } = await supabase
          .from('chat_sessions')
          .insert([{ user_id: userId }])
          .select('id')
          .single();

        if (createError) {
          console.error('Failed to create new session:', createError);
          return res.status(500).json({ 
            error: 'Failed to create chat session',
            details: createError.message
          });
        }

        console.log('Successfully created new session:', newSession.id);
        return res.status(200).json({ session_id: newSession.id });
      } else {
        return res.status(500).json({ 
          error: 'Database error',
          details: sessionError.message
        });
      }
    }

    if (existingSession) {
      console.log('Found existing session:', existingSession.id);
      return res.status(200).json({ session_id: existingSession.id });
    }

    // This should not happen, but just in case
    console.log('No session found and no error, creating new session');
    const { data: newSession, error: createError } = await supabase
      .from('chat_sessions')
      .insert([{ user_id: userId }])
      .select('id')
      .single();

    if (createError) {
      console.error('Failed to create new session:', createError);
      return res.status(500).json({ 
        error: 'Failed to create chat session',
        details: createError.message
      });
    }

    console.log('Successfully created new session:', newSession.id);
    return res.status(200).json({ session_id: newSession.id });

  } catch (error) {
    console.error('Chat sessions error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
} 