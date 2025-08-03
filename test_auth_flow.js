// Test Authentication Flow
const axios = require('axios');

async function testAuthFlow() {
  console.log('🧪 Testing Complete Authentication Flow\n');

  const testUser = {
    phone: '0377612701',
    password: 'password123',
    full_name: 'Test User',
    address: 'Test Address'
  };

  try {
    // Step 1: Test Registration
    console.log('📝 Step 1: Testing Registration...');
    const registerRes = await axios.post('http://localhost:3000/api/auth/register', {
      phone: testUser.phone,
      password: testUser.password,
      full_name: testUser.full_name,
      address: testUser.address
    });
    
    if (registerRes.data.success) {
      console.log('✅ Registration: SUCCESS');
      console.log('   User ID:', registerRes.data.data.user_id);
    } else {
      console.log('❌ Registration: FAILED');
      console.log('   Error:', registerRes.data.message);
      return;
    }

    // Step 2: Test Login
    console.log('\n🔐 Step 2: Testing Login...');
    const loginRes = await axios.post('http://localhost:3000/api/auth/login', {
      phone: testUser.phone,
      password: testUser.password
    });
    
    if (loginRes.data.success) {
      console.log('✅ Login: SUCCESS');
      console.log('   Access Token:', loginRes.data.data.accessToken ? 'PRESENT' : 'MISSING');
      console.log('   User Role:', loginRes.data.data.user.role);
      console.log('   User Name:', loginRes.data.data.user.fullName);
      console.log('   Cookies:', loginRes.headers['set-cookie'] ? 'SET' : 'NOT SET');
      
      const accessToken = loginRes.data.data.accessToken;
      
      // Step 3: Test Protected Endpoint
      console.log('\n🛡️ Step 3: Testing Protected Endpoint...');
      try {
        const meRes = await axios.get('http://localhost:3000/api/auth/me', {
          headers: { 'Authorization': `Bearer ${accessToken}` }
        });
        console.log('✅ Protected Endpoint: SUCCESS');
        console.log('   User Phone:', meRes.data.data.phone);
        console.log('   User Name:', meRes.data.data.fullName);
      } catch (meErr) {
        console.log('❌ Protected Endpoint: FAILED');
        console.log('   Error:', meErr.response?.data?.message || meErr.message);
      }

      // Step 4: Test Token Refresh
      console.log('\n🔄 Step 4: Testing Token Refresh...');
      try {
        const refreshRes = await axios.post('http://localhost:3000/api/auth/refresh', {}, {
          headers: { 'Cookie': loginRes.headers['set-cookie']?.join('; ') || '' }
        });
        console.log('✅ Token Refresh: SUCCESS');
        console.log('   New Access Token:', refreshRes.data.data.accessToken ? 'PRESENT' : 'MISSING');
      } catch (refreshErr) {
        console.log('❌ Token Refresh: FAILED');
        console.log('   Error:', refreshErr.response?.data?.message || refreshErr.message);
      }

      // Step 5: Test Logout
      console.log('\n🚪 Step 5: Testing Logout...');
      try {
        const logoutRes = await axios.post('http://localhost:3000/api/auth/logout', {}, {
          headers: { 'Cookie': loginRes.headers['set-cookie']?.join('; ') || '' }
        });
        console.log('✅ Logout: SUCCESS');
        console.log('   Response:', logoutRes.data.message);
      } catch (logoutErr) {
        console.log('❌ Logout: FAILED');
        console.log('   Error:', logoutErr.response?.data?.message || logoutErr.message);
      }

      // Step 6: Test Access After Logout
      console.log('\n🔒 Step 6: Testing Access After Logout...');
      try {
        await axios.get('http://localhost:3000/api/auth/me', {
          headers: { 'Authorization': `Bearer ${accessToken}` }
        });
        console.log('❌ Access After Logout: SHOULD FAIL - Token still works');
      } catch (meErr) {
        console.log('✅ Access After Logout: CORRECTLY BLOCKED');
        console.log('   Error:', meErr.response?.data?.message || meErr.message);
      }

    } else {
      console.log('❌ Login: FAILED');
      console.log('   Error:', loginRes.data.message);
    }

  } catch (error) {
    console.log('❌ Test Error:', error.response?.data || error.message);
  }

  console.log('\n🎉 Authentication Flow Test Complete!');
}

testAuthFlow(); 