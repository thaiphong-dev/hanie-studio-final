// Test Real Admin Account
const axios = require('axios');

async function testRealAdmin() {
  console.log('🔧 Testing Real Admin Account\n');

  try {
    // Login with real admin credentials
    console.log('📝 Logging in with real admin account...');
    
    const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
      phone: '0377612701',
      password: '123123'
    });

    if (loginResponse.data.success) {
      const { accessToken, refreshToken, user } = loginResponse.data.data;
      console.log('✅ Login successful!');
      console.log('📄 User:', user);
      console.log('🔑 Access Token:', accessToken.substring(0, 50) + '...');

      // Test debug API to check user role
      console.log('\n📝 Testing Debug API...');
      
      const debugResponse = await axios.get('http://localhost:3000/api/debug/user-role', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Debug API Response:', debugResponse.status);
      console.log('📄 Debug Data:', JSON.stringify(debugResponse.data, null, 2));

      // Test admin chat sessions API
      console.log('\n📝 Testing Admin Chat Sessions API...');
      
      const sessionsResponse = await axios.get('http://localhost:3000/api/admin/chat/sessions', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Admin Sessions API Response:', sessionsResponse.status);
      console.log('📄 Sessions Data:', JSON.stringify(sessionsResponse.data, null, 2));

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

      return { accessToken, refreshToken, user };

    } else {
      console.log('❌ Login failed:', loginResponse.data);
    }

  } catch (error) {
    console.log('❌ Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

testRealAdmin(); 