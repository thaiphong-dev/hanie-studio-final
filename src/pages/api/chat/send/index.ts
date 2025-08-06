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

    let currentSessionId = session_id;

    // If no session_id provided, get or create session
    if (!currentSessionId) {
      // Check if user has existing chat session
      const { data: existingSession, error: sessionError } = await supabase
        .from('chat_sessions')
        .select('id')
        .eq('user_id', decoded.sub)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (sessionError && sessionError.code !== 'PGRST116') {
        return res.status(500).json({ error: 'Database error' });
      }

      if (existingSession) {
        currentSessionId = existingSession.id;
      } else {
        // Create new chat session
        const { data: newSession, error: createError } = await supabase
          .from('chat_sessions')
          .insert([{ user_id: decoded.sub }])
          .select('id')
          .single();

        if (createError) {
          return res.status(500).json({ error: 'Failed to create chat session' });
        }

        currentSessionId = newSession.id;
      }
    } else {
      // Verify user owns this session
      const { data: sessionData, error: sessionError } = await supabase
        .from('chat_sessions')
        .select('user_id')
        .eq('id', currentSessionId)
        .single();

      if (sessionError || !sessionData) {
        return res.status(404).json({ error: 'Session not found' });
      }

      if (sessionData.user_id !== decoded.sub) {
        return res.status(403).json({ error: 'Access denied' });
      }
    }

    // Get user profile for sender name
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('id', decoded.sub)
      .single();

    const senderName = userProfile?.full_name || 'User';

    // Insert user message
    const { data: userMessage, error: userMessageError } = await supabase
      .from('chat_messages')
      .insert([{
        session_id: currentSessionId,
        sender: 'user',
        sender_name: senderName,
        content: content.trim()
      }])
      .select('*')
      .single();

    if (userMessageError) {
      return res.status(500).json({ error: 'Failed to send message' });
    }

    // Check if user has already received auto-response today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const { data: todayAutoResponses } = await supabase
      .from('chat_messages')
      .select('id')
      .eq('session_id', currentSessionId)
      .eq('sender', 'hanie')
      .gte('sent_at', today.toISOString())
      .lt('sent_at', tomorrow.toISOString())
      .eq('content', 'Cảm ơn tin nhắn của bạn! Đội ngũ Hanie Studio sẽ phản hồi sớm nhất có thể.');

    // Generate admin response
    const adminResponse = generateAdminResponse(content, !!(todayAutoResponses && todayAutoResponses.length > 0));

    // Insert admin response
    const { error: adminMessageError } = await supabase
      .from('chat_messages')
      .insert([{
        session_id: currentSessionId,
        sender: 'hanie',
        sender_name: 'Hanie Studio',
        content: adminResponse
      }])
      .select('*')
      .single();

    if (adminMessageError) {
      console.error('Failed to insert admin response:', adminMessageError);
    }

    return res.status(200).json({
      session_id: currentSessionId,
      user_message: userMessage,
      admin_response: adminResponse
    });

  } catch (error) {
    console.error('Send message error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// Admin response generator with daily limit for default response
function generateAdminResponse(userMessage: string, hasReceivedToday: boolean): string {
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('xin chào')) {
    return 'Xin chào! Chào mừng bạn đến với Hanie Studio. Chúng tôi có thể giúp gì cho bạn hôm nay?';
  }
  
  if (lowerMessage.includes('booking') || lowerMessage.includes('đặt lịch') || lowerMessage.includes('appointment')) {
    return 'Để đặt lịch, bạn có thể sử dụng nút "Đặt Lịch" trên website hoặc gọi điện trực tiếp đến số 0967.273.066. Chúng tôi sẽ hỗ trợ bạn đặt lịch nhanh chóng!';
  }
  
  if (lowerMessage.includes('price') || lowerMessage.includes('giá') || lowerMessage.includes('cost')) {
    return 'Giá dịch vụ của chúng tôi rất cạnh tranh và phù hợp với chất lượng. Bạn có thể xem bảng giá chi tiết tại trang "Dịch Vụ" hoặc liên hệ trực tiếp để được tư vấn cụ thể.';
  }
  
  if (lowerMessage.includes('time') || lowerMessage.includes('giờ') || lowerMessage.includes('schedule')) {
    return 'Chúng tôi làm việc từ 8:00 sáng đến 8:00 tối, từ thứ 2 đến chủ nhật. Bạn có thể đặt lịch bất kỳ lúc nào trong khung giờ này.';
  }
  
  if (lowerMessage.includes('thank') || lowerMessage.includes('cảm ơn')) {
    return 'Cảm ơn bạn đã liên hệ với Hanie Studio! Chúng tôi rất vui được phục vụ bạn. Nếu có thêm câu hỏi gì, đừng ngại hỏi nhé!';
  }
  
  // Default response - only show once per day
  if (!hasReceivedToday) {
    return 'Cảm ơn tin nhắn của bạn! Đội ngũ Hanie Studio sẽ phản hồi sớm nhất có thể.';
  }
  
  // Alternative responses for subsequent messages on the same day
  const alternativeResponses = [
    'Chúng tôi đã nhận được tin nhắn của bạn. Nhân viên sẽ liên hệ lại trong thời gian sớm nhất.',
    'Xin chào! Cảm ơn bạn đã quan tâm đến Hanie Studio. Bạn có thể cho chúng tôi biết thêm thông tin không?',
    'Chào bạn! Chúng tôi rất vui được hỗ trợ. Bạn có cần tư vấn về dịch vụ nào cụ thể không?',
    'Cảm ơn bạn đã gửi tin nhắn. Chúng tôi sẽ xử lý yêu cầu của bạn sớm nhất có thể.',
    'Xin chào! Bạn có cần hỗ trợ thêm gì không? Chúng tôi luôn sẵn sàng phục vụ!'
  ];
  
  return alternativeResponses[Math.floor(Math.random() * alternativeResponses.length)];
} 