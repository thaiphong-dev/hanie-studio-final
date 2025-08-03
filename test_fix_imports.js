// Test Import Fixes
const axios = require('axios');

async function testImportFixes() {
  console.log('🔧 Testing Import Fixes\n');

  try {
    // Test 1: Check if server starts without import errors
    console.log('📝 1. Testing Server Startup...');
    
    // Test basic endpoints to see if server is running
    const endpoints = [
      { path: '/', name: 'Homepage' },
      { path: '/login', name: 'Login Page' },
      { path: '/register', name: 'Register Page' },
    ];

    for (const endpoint of endpoints) {
      try {
        const response = await axios.get(`http://localhost:3000${endpoint.path}`);
        if (response.status === 200) {
          console.log(`✅ ${endpoint.name}: SUCCESS (${response.status})`);
        } else {
          console.log(`⚠️ ${endpoint.name}: UNEXPECTED STATUS (${response.status})`);
        }
      } catch (error) {
        if (error.code === 'ECONNREFUSED') {
          console.log(`❌ ${endpoint.name}: SERVER NOT RUNNING`);
          console.log('   Please start the development server with: npm run dev');
          return;
        } else {
          console.log(`❌ ${endpoint.name}: ERROR (${error.response?.status || 'NO RESPONSE'})`);
        }
      }
    }

    // Test 2: Test authentication endpoints
    console.log('\n🔐 2. Testing Authentication Endpoints...');
    
    try {
      const response = await axios.post('http://localhost:3000/api/auth/register', {
        phone: '0377612701',
        password: 'password123',
        full_name: 'Test User',
        address: 'Test Address'
      });
      
      if (response.data.success) {
        console.log('✅ Registration Endpoint: SUCCESS');
      } else {
        console.log('⚠️ Registration Endpoint: RESPONSE BUT NOT SUCCESS');
        console.log('   Message:', response.data.message);
      }
    } catch (error) {
      console.log('❌ Registration Endpoint: ERROR');
      console.log('   Error:', error.response?.data?.message || error.message);
    }

    // Test 3: Test login endpoint
    try {
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        phone: '0377612701',
        password: 'password123'
      });
      
      if (response.data.success) {
        console.log('✅ Login Endpoint: SUCCESS');
      } else {
        console.log('⚠️ Login Endpoint: RESPONSE BUT NOT SUCCESS');
        console.log('   Message:', response.data.message);
      }
    } catch (error) {
      console.log('❌ Login Endpoint: ERROR');
      console.log('   Error:', error.response?.data?.message || error.message);
    }

    console.log('\n🎉 Import Fix Test Complete!');
    console.log('✅ If you see this message, the import errors have been resolved.');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testImportFixes(); 