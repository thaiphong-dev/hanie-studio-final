// Simple Authentication Test
const axios = require('axios');

async function testAuth() {
  console.log('🧪 Testing Authentication...\n');

  try {
    // Test 1: Registration
    console.log('📝 1. Testing Registration...');
    const registerRes = await axios.post('http://localhost:3000/api/auth/register', {
      phone: '0123456789',
      password: 'password123',
      full_name: 'Test User',
      address: 'Test Address'
    });
    console.log('✅ Registration:', registerRes.data.success ? 'SUCCESS' : 'FAILED');
    console.log('   Message:', registerRes.data.message);

    // Test 2: Login
    console.log('\n🔐 2. Testing Login...');
    const loginRes = await axios.post('http://localhost:3000/api/auth/login', {
      phone: '0123456789',
      password: 'password123'
    });
    
    console.log('✅ Login:', loginRes.data.success ? 'SUCCESS' : 'FAILED');
    console.log('   Message:', loginRes.data.message);
    
    if (loginRes.data.success) {
      console.log('   Access Token:', loginRes.data.data?.accessToken ? 'PRESENT' : 'MISSING');
      console.log('   User Data:', loginRes.data.data?.user ? 'PRESENT' : 'MISSING');
      console.log('   Cookies:', loginRes.headers['set-cookie'] ? 'SET' : 'NOT SET');
      
      if (loginRes.data.data?.accessToken) {
        // Test 3: Protected Endpoint
        console.log('\n🛡️ 3. Testing Protected Endpoint...');
        try {
          const meRes = await axios.get('http://localhost:3000/api/auth/me', {
            headers: { 'Authorization': `Bearer ${loginRes.data.data.accessToken}` }
          });
          console.log('✅ Protected Endpoint:', meRes.data.success ? 'SUCCESS' : 'FAILED');
        } catch (meErr) {
          console.log('❌ Protected Endpoint Error:', meErr.response?.data?.message || meErr.message);
        }
      }
    }

  } catch (error) {
    console.log('❌ Test Error:', error.response?.data || error.message);
  }
}

testAuth(); 