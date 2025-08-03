// Debug Authentication Flow
// Run this script to test each step

const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function debugAuth() {
  console.log('🔍 Debugging Authentication Flow...\n');

  try {
    // Step 1: Test Registration
    console.log('1️⃣ Testing Registration...');
    const registerResponse = await axios.post(`${BASE_URL}/api/auth/register`, {
      phone: '0123456789',
      password: 'password123',
      full_name: 'Test User',
      address: 'Test Address'
    });
    
    console.log('✅ Registration Response:', registerResponse.data);
    
    // Step 2: Test Login
    console.log('\n2️⃣ Testing Login...');
    const loginResponse = await axios.post(`${BASE_URL}/api/auth/login`, {
      phone: '0123456789',
      password: 'password123'
    });
    
    console.log('✅ Login Response:', {
      success: loginResponse.data.success,
      message: loginResponse.data.message,
      hasAccessToken: !!loginResponse.data.data?.accessToken,
      hasUser: !!loginResponse.data.data?.user,
      userRole: loginResponse.data.data?.user?.role,
      cookies: loginResponse.headers['set-cookie']
    });
    
    if (loginResponse.data.success && loginResponse.data.data?.accessToken) {
      const accessToken = loginResponse.data.data.accessToken;
      
      // Step 3: Test Protected Endpoint
      console.log('\n3️⃣ Testing Protected Endpoint...');
      try {
        const meResponse = await axios.get(`${BASE_URL}/api/auth/me`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        });
        console.log('✅ Me Response:', meResponse.data);
      } catch (meError) {
        console.log('❌ Me Error:', meError.response?.data || meError.message);
      }
      
      // Step 4: Test Token Refresh
      console.log('\n4️⃣ Testing Token Refresh...');
      try {
        const refreshResponse = await axios.post(`${BASE_URL}/api/auth/refresh`, {}, {
          headers: {
            'Cookie': loginResponse.headers['set-cookie']?.join('; ') || ''
          }
        });
        console.log('✅ Refresh Response:', {
          success: refreshResponse.data.success,
          message: refreshResponse.data.message,
          hasNewAccessToken: !!refreshResponse.data.data?.accessToken
        });
      } catch (refreshError) {
        console.log('❌ Refresh Error:', refreshError.response?.data || refreshError.message);
      }
    }
    
  } catch (error) {
    console.log('❌ Error:', error.response?.data || error.message);
  }
}

// Run the debug
debugAuth(); 