// Test with Fresh Token
const axios = require('axios');

async function testWithFreshToken() {
  console.log('🔄 Testing with Fresh Token\n');

  console.log('📝 Instructions:');
  console.log('1. Login to the application in your browser');
  console.log('2. Open DevTools > Console');
  console.log('3. Run this command to get your fresh token:');
  console.log('   JSON.parse(localStorage.getItem("auth-storage")).accessToken');
  console.log('4. Copy the token and replace it in this script');
  console.log('5. Run this script again');
  
  console.log('\n🔧 Manual Testing Steps:');
  console.log('1. Visit http://localhost:3000/login');
  console.log('2. Login with your credentials');
  console.log('3. After successful login, open chat bubble');
  console.log('4. Check if chat loads without errors');
  console.log('5. Try sending a message');
  console.log('6. Check browser console for any errors');
  
  console.log('\n🐛 Debug Commands (in browser console):');
  console.log('// Get current token');
  console.log('JSON.parse(localStorage.getItem("auth-storage")).accessToken');
  console.log('');
  console.log('// Test API call manually');
  console.log('fetch("/api/chat/sessions", {');
  console.log('  headers: { "Authorization": "Bearer YOUR_FRESH_TOKEN" }');
  console.log('}).then(r => r.json()).then(console.log)');
  console.log('');
  console.log('// Check auth state');
  console.log('JSON.parse(localStorage.getItem("auth-storage"))');
  console.log('');
  console.log('// Check if user is authenticated');
  console.log('window.__ZUSTAND_STORE__.getState()');
  
  console.log('\n🎯 Expected Behavior:');
  console.log('- ✅ Fresh token should work without 401 errors');
  console.log('- ✅ Chat sessions should load successfully');
  console.log('- ✅ Messages should load for existing sessions');
  console.log('- ✅ Sending messages should work');
  console.log('- ✅ Realtime updates should work');
  console.log('- ✅ Auto-refresh should work when token expires');
  
  console.log('\n🔧 If you still get errors:');
  console.log('1. Check server logs for detailed error messages');
  console.log('2. Verify JWT_SECRET in .env file');
  console.log('3. Check Supabase connection and permissions');
  console.log('4. Verify chat_sessions table exists and has RLS policies');
  console.log('5. Check if user exists in database');
}

testWithFreshToken(); 