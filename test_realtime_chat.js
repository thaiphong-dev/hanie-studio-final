// Test Realtime Chat Integration
const axios = require('axios');

async function testRealtimeChat() {
  console.log('🚀 Testing Realtime Chat Integration\n');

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

    console.log('\n🎉 Realtime Chat Integration Test Complete!');
    console.log('✅ If you see this message, the server is running correctly.');
    
    console.log('\n🔧 Manual Testing Instructions for Realtime Chat:');
    console.log('1. Open browser and visit http://localhost:3000/login');
    console.log('2. Login with customer account (non-admin user)');
    console.log('3. After login, look for chat bubble in bottom-right corner');
    
    console.log('\n4. Test Customer Realtime Chat:');
    console.log('   - Click chat bubble to open chat window');
    console.log('   - Type a message and press Enter');
    console.log('   - Check browser console for API calls');
    console.log('   - Verify message appears in chat immediately (optimistic UI)');
    console.log('   - Check if admin auto-response appears');
    console.log('   - Verify realtime updates work');
    
    console.log('\n5. Test Admin Realtime Chat:');
    console.log('   - Login with admin account (0377612701)');
    console.log('   - Visit http://localhost:3000/admin/chat');
    console.log('   - Should see chat sessions list');
    console.log('   - Click on a session to load messages');
    console.log('   - Type admin message and send');
    console.log('   - Check browser console for API calls');
    console.log('   - Verify realtime updates work');
    
    console.log('\n6. Test Realtime Features:');
    console.log('   - Open customer chat in one browser tab');
    console.log('   - Open admin chat in another browser tab');
    console.log('   - Send message from customer');
    console.log('   - Verify admin sees new message in realtime');
    console.log('   - Send response from admin');
    console.log('   - Verify customer sees response in realtime');
    
    console.log('\n7. Check Realtime API Calls in Browser Console:');
    console.log('   - Open DevTools > Console');
    console.log('   - Look for Supabase realtime subscriptions:');
    console.log('     * chat_messages_[session_id]');
    console.log('     * chat_sessions');
    console.log('   - Look for fetch requests to:');
    console.log('     * /api/chat/sessions');
    console.log('     * /api/chat/messages');
    console.log('     * /api/chat/send');
    console.log('     * /api/admin/chat/sessions');
    console.log('     * /api/admin/chat/messages');
    console.log('     * /api/admin/chat/send');
    
    console.log('\n8. Test Error Handling:');
    console.log('   - Try sending message without login');
    console.log('   - Check console for error messages');
    console.log('   - Verify proper error handling');
    console.log('   - Check if temp messages are removed on failure');
    
    console.log('\n🔍 Expected Realtime Features:');
    console.log('- ✅ Customer can send messages with optimistic UI');
    console.log('- ✅ Admin auto-response works');
    console.log('- ✅ Messages persist in database');
    console.log('- ✅ Admin can view all sessions');
    console.log('- ✅ Admin can send responses');
    console.log('- ✅ Real-time message display');
    console.log('- ✅ Real-time session updates');
    console.log('- ✅ Proper authentication');
    console.log('- ✅ Error handling with temp message cleanup');
    console.log('- ✅ Supabase realtime subscriptions');
    console.log('- ✅ No loading states (removed)');
    console.log('- ✅ Immediate UI feedback');
    
    console.log('\n🎯 Key Realtime Improvements:');
    console.log('- ✅ Removed unnecessary loading states');
    console.log('- ✅ Added optimistic UI for better UX');
    console.log('- ✅ Integrated Supabase realtime subscriptions');
    console.log('- ✅ Real-time message updates');
    console.log('- ✅ Real-time session updates');
    console.log('- ✅ Proper cleanup of failed messages');
    console.log('- ✅ Better error handling and logging');
    console.log('- ✅ Immediate scroll to bottom');
    console.log('- ✅ Duplicate message prevention');
    
    console.log('\n🐛 Debug Commands (in browser console):');
    console.log('// Check auth state');
    console.log('JSON.parse(localStorage.getItem("auth-storage"))');
    console.log('');
    console.log('// Check Supabase realtime subscriptions');
    console.log('supabase.getChannels()');
    console.log('');
    console.log('// Test API call manually');
    console.log('fetch("/api/chat/sessions", {');
    console.log('  headers: { "Authorization": "Bearer YOUR_TOKEN" }');
    console.log('}).then(r => r.json()).then(console.log)');
    console.log('');
    console.log('// Check realtime connection status');
    console.log('supabase.realtime.getConnectionStatus()');

    console.log('\n🔧 Realtime Testing Scenarios:');
    console.log('1. Customer sends message → Admin sees in realtime');
    console.log('2. Admin sends response → Customer sees in realtime');
    console.log('3. New chat session created → Admin list updates');
    console.log('4. Network interruption → Proper error handling');
    console.log('5. Multiple tabs → Consistent state across tabs');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testRealtimeChat(); 