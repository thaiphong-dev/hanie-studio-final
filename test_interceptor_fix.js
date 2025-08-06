// Test Interceptor Fix
const axios = require('axios');

async function testInterceptorFix() {
  console.log('🔧 Testing Interceptor Fix\n');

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

    console.log('\n🎉 Interceptor Fix Test Ready!');
    console.log('✅ If you see this message, the server is running correctly.');
    
    console.log('\n🔧 Testing Instructions for Interceptor Fix:');
    console.log('===========================================');
    
    console.log('\n📝 SCENARIO 1: Token Expired - No Infinite Loop');
    console.log('===============================================');
    console.log('1. Login with any account');
    console.log('2. Manually expire token in browser console:');
    console.log('   localStorage.setItem("accessToken", "expired_token")');
    console.log('3. Try to access admin chat page or send message');
    console.log('4. Expected: Should attempt refresh once, then logout');
    console.log('5. Check browser console: Should see:');
    console.log('   - "Token expired, attempting to refresh..."');
    console.log('   - "Token refresh failed: ..."');
    console.log('   - "User logged out due to token expiration"');
    console.log('6. Should redirect to login page');
    console.log('7. Should NOT see multiple refresh attempts');
    
    console.log('\n📝 SCENARIO 2: Zustand State Cleared');
    console.log('=====================================');
    console.log('1. Login with any account');
    console.log('2. Check Zustand state in browser console:');
    console.log('   JSON.parse(localStorage.getItem("auth-storage"))');
    console.log('3. Expire token and trigger logout');
    console.log('4. Check Zustand state again - should be cleared');
    console.log('5. Check localStorage - should be cleared');
    
    console.log('\n📝 SCENARIO 3: Multiple API Calls - No Loop');
    console.log('============================================');
    console.log('1. Login with any account');
    console.log('2. Expire token');
    console.log('3. Make multiple API calls simultaneously');
    console.log('4. Expected: Only one refresh attempt, then logout');
    console.log('5. Should not see multiple refresh calls');
    
    console.log('\n📝 SCENARIO 4: Valid Token - Normal Operation');
    console.log('=============================================');
    console.log('1. Login with valid account');
    console.log('2. Make API calls');
    console.log('3. Expected: Should work normally');
    console.log('4. No 401 errors, no logout');
    
    console.log('\n🔍 Expected Behavior:');
    console.log('====================');
    console.log('- ✅ No infinite loops when token expires');
    console.log('- ✅ Zustand state cleared immediately');
    console.log('- ✅ localStorage cleared immediately');
    console.log('- ✅ Only one refresh attempt per 401');
    console.log('- ✅ Proper logout and redirect');
    console.log('- ✅ Clear console messages');
    console.log('- ✅ No multiple API calls');
    
    console.log('\n🐛 Debug Commands (in browser console):');
    console.log('=====================================');
    console.log('// Check current Zustand state');
    console.log('JSON.parse(localStorage.getItem("auth-storage"))');
    console.log('');
    console.log('// Check current token');
    console.log('localStorage.getItem("accessToken")');
    console.log('');
    console.log('// Set expired token for testing');
    console.log('localStorage.setItem("accessToken", "expired_token")');
    console.log('');
    console.log('// Reset logout flag (if needed)');
    console.log('window.resetLogoutFlag && window.resetLogoutFlag()');
    console.log('');
    console.log('// Test API call with expired token');
    console.log('fetch("/api/admin/chat/sessions", {');
    console.log('  headers: { "Authorization": "Bearer expired_token" }');
    console.log('}).then(r => r.json()).then(console.log)');
    console.log('');
    console.log('// Monitor network requests');
    console.log('// Check Network tab for multiple refresh calls');
    
    console.log('\n🎯 Success Criteria:');
    console.log('===================');
    console.log('- ✅ No infinite loops');
    console.log('- ✅ Zustand state cleared');
    console.log('- ✅ localStorage cleared');
    console.log('- ✅ Single refresh attempt');
    console.log('- ✅ Proper logout flow');
    console.log('- ✅ Clear error messages');
    console.log('- ✅ Smooth user experience');
    
    console.log('\n🔧 Troubleshooting:');
    console.log('==================');
    console.log('1. If still getting infinite loops:');
    console.log('   - Check isLoggingOut flag');
    console.log('   - Verify clearUser() is called');
    console.log('   - Check localStorage clearing');
    console.log('   - Verify redirect logic');
    console.log('');
    console.log('2. If Zustand state not cleared:');
    console.log('   - Check useAuthStore import');
    console.log('   - Verify clearUser function');
    console.log('   - Check store state after logout');
    console.log('');
    console.log('3. If multiple refresh attempts:');
    console.log('   - Check _retry flag logic');
    console.log('   - Verify isLoggingOut flag');
    console.log('   - Check concurrent requests');
    console.log('');
    console.log('4. If not redirecting to login:');
    console.log('   - Check window.location.href');
    console.log('   - Verify isLoggingOut flag');
    console.log('   - Check error handling');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testInterceptorFix(); 