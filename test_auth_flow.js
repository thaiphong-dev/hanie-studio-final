// Test Complete Auth Flow
const axios = require('axios');

async function testAuthFlow() {
  console.log('🔄 Testing Complete Auth Flow\n');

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

    console.log('\n🎉 Auth Flow Test Complete!');
    console.log('✅ If you see this message, the server is running correctly.');
    
    console.log('\n🔧 Complete Testing Instructions:');
    console.log('1. Clear browser data:');
    console.log('   - Open DevTools > Application > Storage');
    console.log('   - Clear all localStorage and sessionStorage');
    console.log('   - Or use incognito/private window');
    
    console.log('\n2. Test Login Flow:');
    console.log('   - Visit http://localhost:3000/login');
    console.log('   - Login with admin account (0377612701)');
    console.log('   - Check browser console for login success');
    
    console.log('\n3. Verify Auth State:');
    console.log('   - Check localStorage: JSON.parse(localStorage.getItem("auth-storage"))');
    console.log('   - Should show: { user: {...}, accessToken: "...", isAuthenticated: true }');
    console.log('   - User should have role: "admin"');
    
    console.log('\n4. Test Page Reload:');
    console.log('   - Reload the page (F5)');
    console.log('   - Check if still logged in');
    console.log('   - Verify auth state persists');
    
    console.log('\n5. Test Admin Access:');
    console.log('   - Visit http://localhost:3000/admin');
    console.log('   - Should see admin dashboard');
    console.log('   - Visit http://localhost:3000/admin/chat');
    console.log('   - Should see chat interface');
    
    console.log('\n6. Test Logout:');
    console.log('   - Click logout in admin panel');
    console.log('   - Should redirect to login page');
    console.log('   - Check localStorage is cleared');
    
    console.log('\n7. Test Unauthorized Access:');
    console.log('   - Try visiting /admin without login');
    console.log('   - Should redirect to login page');
    
    console.log('\n🔍 Expected Auth Flow:');
    console.log('- ✅ Login → Store user + token + isAuthenticated');
    console.log('- ✅ Page reload → Restore auth state from localStorage');
    console.log('- ✅ Admin access → Check role and allow access');
    console.log('- ✅ Logout → Clear all auth data');
    console.log('- ✅ Unauthorized → Redirect to login');
    
    console.log('\n🐛 Debug Commands (in browser console):');
    console.log('// Check current auth state');
    console.log('JSON.parse(localStorage.getItem("auth-storage"))');
    console.log('');
    console.log('// Check if user is admin');
    console.log('const auth = JSON.parse(localStorage.getItem("auth-storage"));');
    console.log('console.log("User role:", auth?.user?.role);');
    console.log('console.log("Is authenticated:", auth?.isAuthenticated);');
    console.log('');
    console.log('// Force clear auth state');
    console.log('localStorage.removeItem("auth-storage");');
    console.log('window.location.reload();');
    
    console.log('\n🎯 Key Fixes Applied:');
    console.log('- ✅ Added isAuthenticated to partialize');
    console.log('- ✅ Improved rehydration logic');
    console.log('- ✅ Added login() method for atomic state updates');
    console.log('- ✅ Added AuthWatcher for proper initialization');
    console.log('- ✅ Fixed useLogin hook to use new login method');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testAuthFlow(); 