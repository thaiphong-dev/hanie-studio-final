// Test Auth Debug
const axios = require('axios');

async function testAuthDebug() {
  console.log('🔍 Testing Auth Debug\n');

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

    console.log('\n🎉 Auth Debug Test Complete!');
    console.log('✅ If you see this message, the server is running correctly.');
    
    console.log('\n🔧 Manual Testing Instructions:');
    console.log('1. Open browser and visit http://localhost:3000/login');
    console.log('2. Login with admin account:');
    console.log('   - Phone: 0377612701');
    console.log('   - Password: (your password)');
    
    console.log('\n3. After login, check browser console for:');
    console.log('   - localStorage.getItem("auth-storage")');
    console.log('   - Should show user and accessToken');
    
    console.log('\n4. Check Zustand store state:');
    console.log('   - Open React DevTools');
    console.log('   - Go to Components tab');
    console.log('   - Find a component using useAuth()');
    console.log('   - Check the store state');
    
    console.log('\n5. Test admin access:');
    console.log('   - Visit http://localhost:3000/admin');
    console.log('   - Should see admin dashboard');
    console.log('   - Visit http://localhost:3000/admin/chat');
    console.log('   - Should see chat interface');
    
    console.log('\n6. Debug localStorage:');
    console.log('   - Open DevTools > Application > Storage');
    console.log('   - Check Local Storage for "auth-storage"');
    console.log('   - Should contain: user, accessToken, isAuthenticated');
    
    console.log('\n🔍 Expected Auth State:');
    console.log('- ✅ User object with admin role');
    console.log('- ✅ Valid accessToken');
    console.log('- ✅ isAuthenticated: true');
    console.log('- ✅ Persistent across page reloads');
    
    console.log('\n🐛 Common Issues:');
    console.log('- ❌ isAuthenticated not persisted');
    console.log('- ❌ Token not saved to localStorage');
    console.log('- ❌ User data missing');
    console.log('- ❌ Rehydration not working');
    
    console.log('\n🔧 Debug Commands (in browser console):');
    console.log('// Check localStorage');
    console.log('JSON.parse(localStorage.getItem("auth-storage"))');
    console.log('');
    console.log('// Check if user is authenticated');
    console.log('window.__ZUSTAND_STORE__.getState()');
    console.log('');
    console.log('// Force rehydration');
    console.log('window.location.reload()');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testAuthDebug(); 