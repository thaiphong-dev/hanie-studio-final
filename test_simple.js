// Simple Authentication Test
const axios = require('axios');

async function simpleTest() {
  console.log('🧪 Simple Authentication Test\n');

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
    } else {
      console.log('❌ Registration: FAILED');
      console.log('   Error:', registerRes.data.message);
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
    } else {
      console.log('❌ Login: FAILED');
      console.log('   Error:', loginRes.data.message);
    }

  } catch (error) {
    console.log('❌ Test Error:', error.response?.data || error.message);
  }

  console.log('\n🎉 Simple Test Complete!');
}

simpleTest(); 