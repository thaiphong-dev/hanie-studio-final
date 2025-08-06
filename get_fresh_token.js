// Get Fresh Token
const axios = require('axios');

async function getFreshToken() {
  console.log('🔧 Getting Fresh Token\n');

  try {
    // Login with admin credentials
    console.log('📝 Logging in as admin...');
    
    const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
      phone: '0123456789', // Replace with actual admin phone
      password: 'admin123'  // Replace with actual admin password
    });

    if (loginResponse.data.success) {
      const { accessToken, refreshToken, user } = loginResponse.data.data;
      console.log('✅ Login successful!');
      console.log('📄 User:', user);
      console.log('🔑 Access Token:', accessToken.substring(0, 50) + '...');
      console.log('🔄 Refresh Token:', refreshToken.substring(0, 50) + '...');

      // Test admin API with fresh token
      console.log('\n📝 Testing Admin API with fresh token...');
      
      const response = await axios.get('http://localhost:3000/api/admin/chat/sessions', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Admin API Response:', response.status);
      console.log('📄 Data:', JSON.stringify(response.data, null, 2));

      // Test admin messages API
      console.log('\n📝 Testing Admin Messages API...');
      
      const messagesResponse = await axios.get('http://localhost:3000/api/admin/chat/messages?session_id=48db2166-1683-43a5-959f-39d6bbd59cb6', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Admin Messages API Response:', messagesResponse.status);
      console.log('📄 Data:', JSON.stringify(messagesResponse.data, null, 2));

      return { accessToken, refreshToken, user };

    } else {
      console.log('❌ Login failed:', loginResponse.data);
    }

  } catch (error) {
    console.log('❌ Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

getFreshToken(); 