// Step-by-Step Chat Flow Test
const axios = require('axios');

async function testStepByStepChat() {
  console.log('🔍 Step-by-Step Chat Flow Test\n');

  console.log('📋 TESTING CHECKLIST:');
  console.log('=====================');
  
  console.log('\n✅ PHASE 1: Authentication & Setup');
  console.log('1. Visit http://localhost:3000/login');
  console.log('2. Login with customer account');
  console.log('3. Verify redirect to main page');
  console.log('4. Check if chat bubble appears (bottom-right)');
  console.log('5. Verify user is authenticated in localStorage');
  
  console.log('\n✅ PHASE 2: First Chat Session Creation');
  console.log('1. Click chat bubble');
  console.log('2. Check browser console for:');
  console.log('   - GET /api/chat/sessions (creates new session)');
  console.log('   - Response: { session_id: "uuid" }');
  console.log('3. Verify chat window opens');
  console.log('4. Check for welcome message');
  console.log('5. Verify session ID is stored');
  
  console.log('\n✅ PHASE 3: First Message Send');
  console.log('1. Type "Hello" and press Enter');
  console.log('2. Check browser console for:');
  console.log('   - POST /api/chat/send');
  console.log('   - Body: { session_id, content: "Hello" }');
  console.log('   - Response: { session_id, user_message, admin_response }');
  console.log('3. Verify message appears immediately (optimistic UI)');
  console.log('4. Check if admin auto-response appears');
  console.log('5. Verify realtime subscription is active');
  
  console.log('\n✅ PHASE 4: Message Persistence');
  console.log('1. Close chat window');
  console.log('2. Click chat bubble again');
  console.log('3. Check browser console for:');
  console.log('   - GET /api/chat/sessions (returns existing session)');
  console.log('   - GET /api/chat/messages?session_id=EXISTING_ID');
  console.log('   - Response: { messages: [...] }');
  console.log('4. Verify previous messages are loaded');
  console.log('5. Send another message');
  console.log('6. Verify new message appears');
  
  console.log('\n✅ PHASE 5: Admin Interface');
  console.log('1. Open new browser tab');
  console.log('2. Login with admin account (0377612701)');
  console.log('3. Visit http://localhost:3000/admin/chat');
  console.log('4. Check browser console for:');
  console.log('   - GET /api/admin/chat/sessions');
  console.log('   - Response: { sessions: [...] }');
  console.log('5. Verify customer session appears in list');
  console.log('6. Click on customer session');
  console.log('7. Check browser console for:');
  console.log('   - GET /api/admin/chat/messages?session_id=SESSION_ID');
  console.log('8. Verify customer messages are loaded');
  
  console.log('\n✅ PHASE 6: Admin Response');
  console.log('1. Type admin response and send');
  console.log('2. Check browser console for:');
  console.log('   - POST /api/admin/chat/send');
  console.log('   - Body: { session_id, content }');
  console.log('   - Response: { message }');
  console.log('3. Verify message appears in admin interface');
  
  console.log('\n✅ PHASE 7: Realtime Testing');
  console.log('1. Keep both customer and admin windows open');
  console.log('2. Send message from customer');
  console.log('3. Verify admin sees message in realtime');
  console.log('4. Send response from admin');
  console.log('5. Verify customer sees response in realtime');
  console.log('6. Check browser console for realtime events');
  
  console.log('\n✅ PHASE 8: Error Handling');
  console.log('1. Try accessing chat without login');
  console.log('2. Test with expired token');
  console.log('3. Verify auto-refresh works');
  console.log('4. Test network interruption');
  console.log('5. Verify graceful error recovery');
  
  console.log('\n🔍 EXPECTED API RESPONSES:');
  console.log('==========================');
  
  console.log('\n1. GET /api/chat/sessions');
  console.log('Response: { session_id: "uuid" }');
  
  console.log('\n2. GET /api/chat/messages?session_id=uuid');
  console.log('Response: { messages: [...] }');
  
  console.log('\n3. POST /api/chat/send');
  console.log('Request: { session_id: "uuid", content: "message" }');
  console.log('Response: { session_id: "uuid", user_message: {...}, admin_response: "..." }');
  
  console.log('\n4. GET /api/admin/chat/sessions');
  console.log('Response: { sessions: [{ id, user_phone, user_name, last_message, unread_count }] }');
  
  console.log('\n5. GET /api/admin/chat/messages?session_id=uuid');
  console.log('Response: { messages: [...] }');
  
  console.log('\n6. POST /api/admin/chat/send');
  console.log('Request: { session_id: "uuid", content: "message" }');
  console.log('Response: { message: {...} }');
  
  console.log('\n🐛 DEBUG COMMANDS:');
  console.log('==================');
  console.log('// Check authentication');
  console.log('JSON.parse(localStorage.getItem("auth-storage"))');
  console.log('');
  console.log('// Check current session');
  console.log('localStorage.getItem("chat-session-id")');
  console.log('');
  console.log('// Test sessions API');
  console.log('fetch("/api/chat/sessions", {');
  console.log('  headers: { "Authorization": "Bearer YOUR_TOKEN" }');
  console.log('}).then(r => r.json()).then(console.log)');
  console.log('');
  console.log('// Test messages API');
  console.log('fetch("/api/chat/messages?session_id=SESSION_ID", {');
  console.log('  headers: { "Authorization": "Bearer YOUR_TOKEN" }');
  console.log('}).then(r => r.json()).then(console.log)');
  console.log('');
  console.log('// Test send message API');
  console.log('fetch("/api/chat/send", {');
  console.log('  method: "POST",');
  console.log('  headers: { "Authorization": "Bearer YOUR_TOKEN", "Content-Type": "application/json" },');
  console.log('  body: JSON.stringify({ session_id: "SESSION_ID", content: "Test message" })');
  console.log('}).then(r => r.json()).then(console.log)');
  console.log('');
  console.log('// Check realtime subscriptions');
  console.log('supabase.getChannels()');
  console.log('');
  console.log('// Check realtime connection');
  console.log('supabase.realtime.getConnectionStatus()');
  
  console.log('\n🎯 SUCCESS CRITERIA:');
  console.log('===================');
  console.log('✅ Customer can create new chat session');
  console.log('✅ Customer can send messages');
  console.log('✅ Admin auto-response works');
  console.log('✅ Messages persist in database');
  console.log('✅ Admin can view all sessions');
  console.log('✅ Admin can view session messages');
  console.log('✅ Admin can send responses');
  console.log('✅ Real-time message updates');
  console.log('✅ Real-time session updates');
  console.log('✅ Optimistic UI for better UX');
  console.log('✅ Proper error handling');
  console.log('✅ Auto token refresh');
  console.log('✅ Duplicate message prevention');
  console.log('✅ Session persistence across page reloads');
  
  console.log('\n🔧 TROUBLESHOOTING:');
  console.log('==================');
  console.log('1. If chat bubble doesn\'t appear:');
  console.log('   - Check if user is authenticated');
  console.log('   - Verify chat bubble component is rendered');
  console.log('   - Check browser console for errors');
  console.log('');
  console.log('2. If API calls fail:');
  console.log('   - Check browser console for detailed errors');
  console.log('   - Verify token is valid and not expired');
  console.log('   - Check server logs for detailed errors');
  console.log('   - Verify JWT_SECRET in .env file');
  console.log('');
  console.log('3. If realtime doesn\'t work:');
  console.log('   - Check Supabase connection');
  console.log('   - Verify realtime is enabled in Supabase');
  console.log('   - Check browser console for subscription errors');
  console.log('   - Verify chat_messages table has realtime enabled');
  console.log('');
  console.log('4. If messages don\'t persist:');
  console.log('   - Check database connection');
  console.log('   - Verify RLS policies on chat tables');
  console.log('   - Check if user has proper permissions');
  console.log('   - Verify chat_sessions and chat_messages tables exist');
  console.log('');
  console.log('5. If admin can\'t see sessions:');
  console.log('   - Verify admin role in database');
  console.log('   - Check admin API permissions');
  console.log('   - Verify session ownership');
  console.log('   - Check if admin user exists in database');
  
  console.log('\n📝 TESTING NOTES:');
  console.log('================');
  console.log('- Each phase should be tested in order');
  console.log('- Check browser console for all API calls');
  console.log('- Verify responses match expected format');
  console.log('- Test both success and error scenarios');
  console.log('- Verify realtime functionality works');
  console.log('- Check that messages persist across page reloads');
  console.log('- Ensure proper error handling and user feedback');
}

testStepByStepChat(); 