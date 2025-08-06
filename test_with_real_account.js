// Test with Real Account
const axios = require('axios');

async function testWithRealAccount() {
  console.log('🔧 Testing with Real Account\n');

  try {
    // Login with provided credentials
    console.log('📝 Logging in with real account...');
    
    const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
      phone: '0377612701',
      password: '123213'
    });

    if (loginResponse.data.success) {
      const { accessToken, refreshToken, user } = loginResponse.data.data;
      console.log('✅ Login successful!');
      console.log('📄 User:', user);
      console.log('🔑 Access Token:', accessToken.substring(0, 50) + '...');
      console.log('🔄 Refresh Token:', refreshToken.substring(0, 50) + '...');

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

      // Test admin API with fresh token
      console.log('\n📝 Testing Admin Chat Sessions API...');
      
      const sessionsResponse = await axios.get('http://localhost:3000/api/admin/chat/sessions', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Admin Sessions API Response:', sessionsResponse.status);
      console.log('📄 Sessions Data:', JSON.stringify(sessionsResponse.data, null, 2));

      // Test admin messages API if sessions exist
      if (sessionsResponse.data.sessions && sessionsResponse.data.sessions.length > 0) {
        const sessionId = sessionsResponse.data.sessions[0].id;
        console.log('\n📝 Testing Admin Messages API with session:', sessionId);
        
        const messagesResponse = await axios.get(`http://localhost:3000/api/admin/chat/messages?session_id=${sessionId}`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('✅ Admin Messages API Response:', messagesResponse.status);
        console.log('📄 Messages Data:', JSON.stringify(messagesResponse.data, null, 2));
      }

      return { accessToken, refreshToken, user };

    } else {
      console.log('❌ Login failed:', loginResponse.data);
    }

  } catch (error) {
    console.log('❌ Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

testWithRealAccount(); 