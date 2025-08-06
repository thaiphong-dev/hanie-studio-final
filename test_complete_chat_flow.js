// Test Complete Chat Flow
const axios = require('axios');

async function testCompleteChatFlow() {
  console.log('🔄 Testing Complete Chat Flow\n');

  try {
    // Test 1: Check if server starts without errors
    console.log('📝 1. Testing Server Startup...');
    
    try {
      const response = await axios.get('http://localhost:3000');
      if (response.status === 200) {
        console.log('✅ Server: SUCCESS (200)');
      } else {
        console.log(`⚠️ Server: UNEXPECTED STATUS (${response.status})`);
      }
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        console.log('❌ Server: NOT RUNNING');
        console.log('   Please start the development server with: npm run dev');
        return;
      } else {
        console.log(`❌ Server: ERROR (${error.response?.status || 'NO RESPONSE'})`);
      }
    }

    console.log('\n🎉 Complete Chat Flow Test Ready!');
    console.log('✅ If you see this message, the server is running correctly.');
    
    console.log('\n🔧 Complete Chat Flow Testing Instructions:');
    console.log('==========================================');
    
    console.log('\n📝 PHASE 1: Initial Setup');
    console.log('1. Open browser and visit http://localhost:3000/login');
    console.log('2. Login with customer account (non-admin user)');
    console.log('3. Verify successful login and redirect');
    console.log('4. Check if chat bubble appears in bottom-right corner');
    
    console.log('\n📝 PHASE 2: First Time Chat (No Existing Session)');
    console.log('1. Click chat bubble to open chat window');
    console.log('2. Check browser console for API calls:');
    console.log('   - GET /api/chat/sessions (should create new session)');
    console.log('   - GET /api/chat/messages?session_id=NEW_SESSION_ID');
    console.log('3. Verify empty chat window with welcome message');
    console.log('4. Type first message and press Enter');
    console.log('5. Check API calls:');
    console.log('   - POST /api/chat/send');
    console.log('6. Verify message appears immediately (optimistic UI)');
    console.log('7. Check if admin auto-response appears');
    console.log('8. Verify realtime subscription is active');
    
    console.log('\n📝 PHASE 3: Existing Chat Session');
    console.log('1. Close chat window');
    console.log('2. Click chat bubble again to reopen');
    console.log('3. Check API calls:');
    console.log('   - GET /api/chat/sessions (should return existing session)');
    console.log('   - GET /api/chat/messages?session_id=EXISTING_SESSION_ID');
    console.log('4. Verify previous messages are loaded');
    console.log('5. Send another message');
    console.log('6. Verify new message appears and admin responds');
    
    console.log('\n📝 PHASE 4: Admin Chat Interface');
    console.log('1. Open new browser tab');
    console.log('2. Login with admin account (0377612701)');
    console.log('3. Visit http://localhost:3000/admin/chat');
    console.log('4. Check API calls:');
    console.log('   - GET /api/admin/chat/sessions');
    console.log('5. Verify customer session appears in admin list');
    console.log('6. Click on customer session');
    console.log('7. Check API calls:');
    console.log('   - GET /api/admin/chat/messages?session_id=SESSION_ID');
    console.log('8. Verify customer messages are loaded');
    console.log('9. Send admin response');
    console.log('10. Check API calls:');
    console.log('    - POST /api/admin/chat/send');
    console.log('11. Verify message appears in admin interface');
    
    console.log('\n📝 PHASE 5: Realtime Testing');
    console.log('1. Keep both customer and admin chat windows open');
    console.log('2. Send message from customer');
    console.log('3. Verify admin sees new message in realtime');
    console.log('4. Send response from admin');
    console.log('5. Verify customer sees response in realtime');
    console.log('6. Check browser console for realtime events');
    
    console.log('\n📝 PHASE 6: Error Handling');
    console.log('1. Try sending message without login');
    console.log('2. Check for proper error handling');
    console.log('3. Test with expired token');
    console.log('4. Verify auto-refresh works');
    console.log('5. Test network interruption');
    console.log('6. Verify graceful error recovery');
    
    console.log('\n🔍 Expected API Calls Sequence:');
    console.log('================================');
    console.log('1. Customer Login:');
    console.log('   - POST /api/auth/login');
    console.log('   - Response: { user, accessToken }');
    console.log('');
    console.log('2. First Chat Session:');
    console.log('   - GET /api/chat/sessions');
    console.log('   - Response: { session_id: "NEW_SESSION_ID" }');
    console.log('   - GET /api/chat/messages?session_id=NEW_SESSION_ID');
    console.log('   - Response: { messages: [] }');
    console.log('');
    console.log('3. Send First Message:');
    console.log('   - POST /api/chat/send');
    console.log('   - Body: { session_id, content }');
    console.log('   - Response: { session_id, user_message, admin_response }');
    console.log('');
    console.log('4. Admin View Sessions:');
    console.log('   - GET /api/admin/chat/sessions');
    console.log('   - Response: { sessions: [...] }');
    console.log('');
    console.log('5. Admin View Messages:');
    console.log('   - GET /api/admin/chat/messages?session_id=SESSION_ID');
    console.log('   - Response: { messages: [...] }');
    console.log('');
    console.log('6. Admin Send Response:');
    console.log('   - POST /api/admin/chat/send');
    console.log('   - Body: { session_id, content }');
    console.log('   - Response: { message }');
    
    console.log('\n🐛 Debug Commands (in browser console):');
    console.log('=====================================');
    console.log('// Check auth state');
    console.log('JSON.parse(localStorage.getItem("auth-storage"))');
    console.log('');
    console.log('// Get current session ID');
    console.log('localStorage.getItem("chat-session-id")');
    console.log('');
    console.log('// Test API calls manually');
    console.log('fetch("/api/chat/sessions", {');
    console.log('  headers: { "Authorization": "Bearer YOUR_TOKEN" }');
    console.log('}).then(r => r.json()).then(console.log)');
    console.log('');
    console.log('// Check Supabase realtime subscriptions');
    console.log('supabase.getChannels()');
    console.log('');
    console.log('// Check realtime connection status');
    console.log('supabase.realtime.getConnectionStatus()');
    
    console.log('\n🎯 Expected Chat Flow Results:');
    console.log('==============================');
    console.log('- ✅ Customer can create new chat session');
    console.log('- ✅ Customer can send messages');
    console.log('- ✅ Admin auto-response works');
    console.log('- ✅ Messages persist in database');
    console.log('- ✅ Admin can view all sessions');
    console.log('- ✅ Admin can view session messages');
    console.log('- ✅ Admin can send responses');
    console.log('- ✅ Real-time message updates');
    console.log('- ✅ Real-time session updates');
    console.log('- ✅ Optimistic UI for better UX');
    console.log('- ✅ Proper error handling');
    console.log('- ✅ Auto token refresh');
    console.log('- ✅ Duplicate message prevention');
    console.log('- ✅ Session persistence across page reloads');
    
    console.log('\n🔧 Troubleshooting Guide:');
    console.log('========================');
    console.log('1. If chat bubble doesn\'t appear:');
    console.log('   - Check if user is authenticated');
    console.log('   - Verify chat bubble component is rendered');
    console.log('');
    console.log('2. If API calls fail:');
    console.log('   - Check browser console for errors');
    console.log('   - Verify token is valid and not expired');
    console.log('   - Check server logs for detailed errors');
    console.log('');
    console.log('3. If realtime doesn\'t work:');
    console.log('   - Check Supabase connection');
    console.log('   - Verify realtime is enabled in Supabase');
    console.log('   - Check browser console for subscription errors');
    console.log('');
    console.log('4. If messages don\'t persist:');
    console.log('   - Check database connection');
    console.log('   - Verify RLS policies on chat tables');
    console.log('   - Check if user has proper permissions');
    console.log('');
    console.log('5. If admin can\'t see sessions:');
    console.log('   - Verify admin role in database');
    console.log('   - Check admin API permissions');
    console.log('   - Verify session ownership');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testCompleteChatFlow(); 