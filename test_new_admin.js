// Test New Admin
const axios = require('axios');

async function testNewAdmin() {
  console.log('🔧 Testing New Admin\n');

  try {
    // Register a new admin user with different phone
    console.log('📝 Registering new admin user...');
    
    const registerResponse = await axios.post('http://localhost:3000/api/auth/register', {
      phone: '0123456789',
      password: 'admin123456',
      full_name: 'Hanie Admin',
      role: 'admin'
    });

    if (registerResponse.data.success) {
      console.log('✅ Registration successful!');
      console.log('📄 Response:', JSON.stringify(registerResponse.data, null, 2));
    } else {
      console.log('⚠️ Registration response:', JSON.stringify(registerResponse.data, null, 2));
    }

    // Try to login
    console.log('\n📝 Logging in...');
    
    const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
      phone: '0123456789',
      password: 'admin123456'
    });

    if (loginResponse.data.success) {
      const { accessToken, refreshToken, user } = loginResponse.data.data;
      console.log('✅ Login successful!');
      console.log('📄 User:', user);
      console.log('🔑 Access Token:', accessToken.substring(0, 50) + '...');

      // Test debug API
      console.log('\n📝 Testing Debug API...');
      
      const debugResponse = await axios.get('http://localhost:3000/api/debug/user-role', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Debug API Response:', debugResponse.status);
      console.log('📄 Debug Data:', JSON.stringify(debugResponse.data, null, 2));

      // Test admin API
      console.log('\n📝 Testing Admin API...');
      
      const adminResponse = await axios.get('http://localhost:3000/api/admin/chat/sessions', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Admin API Response:', adminResponse.status);
      console.log('📄 Admin Data:', JSON.stringify(adminResponse.data, null, 2));

      // Test admin messages API with the session from curl
      console.log('\n📝 Testing Admin Messages API...');
      
      const messagesResponse = await axios.get('http://localhost:3000/api/admin/chat/messages?session_id=48db2166-1683-43a5-959f-39d6bbd59cb6', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Admin Messages API Response:', messagesResponse.status);
      console.log('📄 Messages Data:', JSON.stringify(messagesResponse.data, null, 2));

    } else {
      console.log('❌ Login failed:', loginResponse.data);
    }

  } catch (error) {
    console.log('❌ Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

testNewAdmin(); 