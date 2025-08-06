// Debug Admin Role Issue
const axios = require('axios');
const jwt = require('jsonwebtoken');

async function debugAdminRole() {
  console.log('🔧 Debugging Admin Role Issue\n');

  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMzVjYmJhOC00MmNhLTRmMzYtODc4MS0yYWU2MDdlMWZhNDEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3NTQzMjAxMTAsImV4cCI6MTc1NDMyMTAxMCwiYXVkIjoiaGFuaWUtc3R1ZGlvLXVzZXJzIiwiaXNzIjoiaGFuaWUtc3R1ZGlvIn0.2fvkmIduSIrzyex7hnZn7i35GXpqITis2QH1l0MJc6Y';

  try {
    // Decode JWT token
    console.log('📝 Decoding JWT token...');
    const decoded = jwt.decode(token);
    console.log('✅ Decoded token:', JSON.stringify(decoded, null, 2));

    // Check if token is expired
    const now = Math.floor(Date.now() / 1000);
    console.log('🕐 Current time:', now);
    console.log('🕐 Token exp:', decoded.exp);
    console.log('❓ Token expired:', now > decoded.exp);

    // Always try to refresh token
    console.log('\n📝 Refreshing token...');
    
    // Try to get a new token by calling refresh
    const refreshResponse = await axios.post('http://localhost:3000/api/auth/refresh', {}, {
      withCredentials: true,
      headers: {
        'Cookie': 'refresh_token=cba010e660a316e0d3243c8ec732876eff3b29dea92c77ae5540e3af8b9a266c995c0661321e19e3badede340f74331df972f35fb9a9a5730931721acfdbc5a7'
      }
    });

    if (refreshResponse.data.success) {
      const newToken = refreshResponse.data.data.accessToken;
      console.log('✅ Got new token:', newToken.substring(0, 50) + '...');

      // Decode new token
      const newDecoded = jwt.decode(newToken);
      console.log('✅ New token decoded:', JSON.stringify(newDecoded, null, 2));

      // Test debug API
      console.log('\n📝 Testing Debug API...');
      
      const debugResponse = await axios.get('http://localhost:3000/api/debug/user-role', {
        headers: {
          'Authorization': `Bearer ${newToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Debug API Response:', debugResponse.status);
      console.log('📄 Debug Data:', JSON.stringify(debugResponse.data, null, 2));

      // Test admin API with new token
      console.log('\n📝 Testing Admin API with new token...');
      
      const response = await axios.get('http://localhost:3000/api/admin/chat/sessions', {
        headers: {
          'Authorization': `Bearer ${newToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ API Response:', response.status);
      console.log('📄 Data:', JSON.stringify(response.data, null, 2));

    } else {
      console.log('❌ Failed to refresh token');
    }

  } catch (error) {
    console.log('❌ Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

debugAdminRole(); 