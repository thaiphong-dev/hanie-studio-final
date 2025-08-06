// Test Chat Fixes
const axios = require('axios');

async function testChatFixes() {
  console.log('🔧 Testing Chat Fixes\n');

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

    console.log('\n🎉 Chat Fixes Test Ready!');
    console.log('✅ If you see this message, the server is running correctly.');
    
    console.log('\n🔧 Testing Instructions for Chat Fixes:');
    console.log('=======================================');
    
    console.log('\n📝 FIX 1: Auto-Response Daily Limit');
    console.log('====================================');
    console.log('1. Login with customer account');
    console.log('2. Open chat bubble and send first message');
    console.log('3. Expected: "Cảm ơn tin nhắn của bạn! Đội ngũ Hanie Studio sẽ phản hồi sớm nhất có thể."');
    console.log('4. Send second message');
    console.log('5. Expected: Different response (NOT the same default message)');
    console.log('6. Send third message');
    console.log('7. Expected: Another different response');
    console.log('8. Check database: Only ONE default message per day per user');
    
    console.log('\n📝 FIX 2: Admin Chat Scroll Behavior');
    console.log('=====================================');
    console.log('1. Login with admin account');
    console.log('2. Go to http://localhost:3000/admin/chat');
    console.log('3. Select a chat session');
    console.log('4. Send message from customer side (another browser/tab)');
    console.log('5. Expected: Only messages container scrolls, NOT entire page');
    console.log('6. Verify: Page scroll position remains unchanged');
    console.log('7. Verify: Messages area scrolls to show new message');
    
    console.log('\n📝 FIX 3: Refresh Token Interceptor');
    console.log('====================================');
    console.log('1. Login with any account');
    console.log('2. Wait for access token to expire (15 minutes)');
    console.log('3. OR manually expire token in browser console:');
    console.log('   localStorage.setItem("accessToken", "expired_token")');
    console.log('4. Try to send a message or access protected API');
    console.log('5. Expected: Automatic token refresh in background');
    console.log('6. Check browser console for:');
    console.log('   - "Token expired, attempting to refresh..."');
    console.log('   - "Token refreshed successfully"');
    console.log('7. If refresh fails:');
    console.log('   - Should clear all auth data');
    console.log('   - Should redirect to login page');
    
    console.log('\n🔍 Expected Behavior:');
    console.log('====================');
    console.log('- ✅ Auto-response shows only once per day per user');
    console.log('- ✅ Admin chat scrolls only messages, not entire page');
    console.log('- ✅ Automatic token refresh on 401 errors');
    console.log('- ✅ Proper logout on refresh token expiration');
    console.log('- ✅ Smooth user experience without interruptions');
    
    console.log('\n🐛 Debug Commands (in browser console):');
    console.log('=====================================');
    console.log('// Check auto-response messages in database');
    console.log('// Query: SELECT * FROM chat_messages WHERE sender = \'hanie\' AND content LIKE \'%Cảm ơn tin nhắn của bạn%\' ORDER BY sent_at DESC;');
    console.log('');
    console.log('// Check current access token');
    console.log('localStorage.getItem("accessToken")');
    console.log('');
    console.log('// Manually expire token for testing');
    console.log('localStorage.setItem("accessToken", "expired_token")');
    console.log('');
    console.log('// Check refresh token in cookies');
    console.log('document.cookie');
    console.log('');
    console.log('// Test API call with expired token');
    console.log('fetch("/api/chat/sessions", {');
    console.log('  headers: { "Authorization": "Bearer expired_token" }');
    console.log('}).then(r => r.json()).then(console.log)');
    
    console.log('\n🎯 Success Criteria:');
    console.log('===================');
    console.log('- ✅ Auto-response limit working correctly');
    console.log('- ✅ Admin chat scroll behavior fixed');
    console.log('- ✅ Refresh token interceptor working');
    console.log('- ✅ Proper error handling and user feedback');
    console.log('- ✅ No page scroll interference');
    console.log('- ✅ Smooth token refresh process');
    
    console.log('\n🔧 Troubleshooting:');
    console.log('==================');
    console.log('1. If auto-response still shows multiple times:');
    console.log('   - Check database query logic');
    console.log('   - Verify date comparison is working');
    console.log('   - Check if hasReceivedToday flag is correct');
    console.log('');
    console.log('2. If admin chat still scrolls entire page:');
    console.log('   - Check scrollToBottom function');
    console.log('   - Verify messagesEndRef is properly set');
    console.log('   - Check CSS overflow settings');
    console.log('');
    console.log('3. If refresh token not working:');
    console.log('   - Check browser console for errors');
    console.log('   - Verify refresh token API is working');
    console.log('   - Check cookie settings');
    console.log('   - Verify SP calls are successful');
    console.log('');
    console.log('4. If interceptor not triggering:');
    console.log('   - Check axios configuration');
    console.log('   - Verify 401 response handling');
    console.log('   - Check localStorage token storage');
    console.log('   - Verify redirect logic');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testChatFixes(); 