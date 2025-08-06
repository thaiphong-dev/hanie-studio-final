// Test JWT Fix
const axios = require('axios');

async function testJwtFix() {
  console.log('🔧 Testing JWT Fix\n');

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

    console.log('\n🎉 JWT Fix Test Ready!');
    console.log('✅ If you see this message, the server is running correctly.');
    
    console.log('\n🔧 Testing Instructions for JWT Fix:');
    console.log('====================================');
    
    console.log('\n📝 SCENARIO 1: Expired Token Test');
    console.log('==================================');
    console.log('1. Login with any account');
    console.log('2. Manually expire token in browser console:');
    console.log('   localStorage.setItem("accessToken", "expired_token")');
    console.log('3. Try to access admin chat page');
    console.log('4. Expected: Should return 401, NOT 500');
    console.log('5. Check browser console for proper error message');
    
    console.log('\n📝 SCENARIO 2: Invalid Token Test');
    console.log('==================================');
    console.log('1. Set invalid token in browser console:');
    console.log('   localStorage.setItem("accessToken", "invalid_token")');
    console.log('2. Try to send a chat message');
    console.log('3. Expected: Should return 401, NOT 500');
    console.log('4. Check browser console for proper error message');
    
    console.log('\n📝 SCENARIO 3: No Token Test');
    console.log('=============================');
    console.log('1. Clear token in browser console:');
    console.log('   localStorage.removeItem("accessToken")');
    console.log('2. Try to access any protected API');
    console.log('3. Expected: Should return 401, NOT 500');
    console.log('4. Check browser console for proper error message');
    
    console.log('\n📝 SCENARIO 4: Valid Token Test');
    console.log('================================');
    console.log('1. Login with valid account');
    console.log('2. Try to access protected APIs');
    console.log('3. Expected: Should work normally');
    console.log('4. No 401 or 500 errors');
    
    console.log('\n🔍 Expected Behavior:');
    console.log('====================');
    console.log('- ✅ Expired tokens return 401, not 500');
    console.log('- ✅ Invalid tokens return 401, not 500');
    console.log('- ✅ No tokens return 401, not 500');
    console.log('- ✅ Valid tokens work normally');
    console.log('- ✅ Proper error messages in console');
    console.log('- ✅ Interceptor should handle 401 properly');
    
    console.log('\n🐛 Debug Commands (in browser console):');
    console.log('=====================================');
    console.log('// Check current token');
    console.log('localStorage.getItem("accessToken")');
    console.log('');
    console.log('// Set expired token for testing');
    console.log('localStorage.setItem("accessToken", "expired_token")');
    console.log('');
    console.log('// Set invalid token for testing');
    console.log('localStorage.setItem("accessToken", "invalid_token")');
    console.log('');
    console.log('// Clear token for testing');
    console.log('localStorage.removeItem("accessToken")');
    console.log('');
    console.log('// Test API call with expired token');
    console.log('fetch("/api/admin/chat/sessions", {');
    console.log('  headers: { "Authorization": "Bearer expired_token" }');
    console.log('}).then(r => r.json()).then(console.log)');
    console.log('');
    console.log('// Test API call with invalid token');
    console.log('fetch("/api/admin/chat/sessions", {');
    console.log('  headers: { "Authorization": "Bearer invalid_token" }');
    console.log('}).then(r => r.json()).then(console.log)');
    console.log('');
    console.log('// Test API call without token');
    console.log('fetch("/api/admin/chat/sessions").then(r => r.json()).then(console.log)');
    
    console.log('\n🎯 Success Criteria:');
    console.log('===================');
    console.log('- ✅ All JWT errors return 401 status');
    console.log('- ✅ No more 500 errors for JWT issues');
    console.log('- ✅ Proper error messages in response');
    console.log('- ✅ Interceptor handles 401 correctly');
    console.log('- ✅ User gets redirected to login properly');
    console.log('- ✅ Console shows proper error details');
    
    console.log('\n🔧 Troubleshooting:');
    console.log('==================');
    console.log('1. If still getting 500 errors:');
    console.log('   - Check if all API routes are updated');
    console.log('   - Verify try-catch blocks around jwtVerify');
    console.log('   - Check error handling in each API route');
    console.log('');
    console.log('2. If 401 not triggering interceptor:');
    console.log('   - Check axios configuration');
    console.log('   - Verify response interceptor is working');
    console.log('   - Check if token is being sent correctly');
    console.log('');
    console.log('3. If user not redirected to login:');
    console.log('   - Check interceptor redirect logic');
    console.log('   - Verify localStorage clearing');
    console.log('   - Check window.location.href assignment');
    console.log('');
    console.log('4. If error messages not clear:');
    console.log('   - Check error response format');
    console.log('   - Verify error details are included');
    console.log('   - Check console logging');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testJwtFix(); 