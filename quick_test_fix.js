// Quick Test to Verify Function Overloading Fix
const axios = require('axios');

async function quickTest() {
  console.log('🧪 Quick Test - Function Overloading Fix\n');

  try {
    // Test 1: Registration
    console.log('📝 1. Testing Registration...');
    const registerRes = await axios.post('http://localhost:3000/api/auth/register', {
      phone: '0377612701',
      password: 'password123',
      full_name: 'Test User',
      address: 'Test Address'
    });
    
    if (registerRes.data.success) {
      console.log('✅ Registration: SUCCESS');
      console.log('   User ID:', registerRes.data.data.user_id);
    } else {
      console.log('❌ Registration: FAILED');
      console.log('   Error:', registerRes.data.message);
      return;
    }

    // Test 2: Login
    console.log('\n🔐 2. Testing Login...');
    const loginRes = await axios.post('http://localhost:3000/api/auth/login', {
      phone: '0377612701',
      password: 'password123'
    });
    
    if (loginRes.data.success) {
      console.log('✅ Login: SUCCESS');
      console.log('   Access Token:', loginRes.data.data.accessToken ? 'PRESENT' : 'MISSING');
      console.log('   User Role:', loginRes.data.data.user.role);
      console.log('   Cookies:', loginRes.headers['set-cookie'] ? 'SET' : 'NOT SET');
      
      // Test 3: Protected Endpoint
      console.log('\n🛡️ 3. Testing Protected Endpoint...');
      try {
        const meRes = await axios.get('http://localhost:3000/api/auth/me', {
          headers: { 'Authorization': `Bearer ${loginRes.data.data.accessToken}` }
        });
        console.log('✅ Protected Endpoint: SUCCESS');
        console.log('   User Phone:', meRes.data.data.phone);
      } catch (meErr) {
        console.log('❌ Protected Endpoint: FAILED');
        console.log('   Error:', meErr.response?.data?.message || meErr.message);
      }
    } else {
      console.log('❌ Login: FAILED');
      console.log('   Error:', loginRes.data.message);
    }

  } catch (error) {
    console.log('❌ Test Error:', error.response?.data || error.message);
  }
}

quickTest(); 