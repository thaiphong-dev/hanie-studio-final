// Debug Chat Sessions API
const axios = require('axios');

async function debugChatSessions() {
  console.log('🔍 Debugging Chat Sessions API\n');

  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJmMzVmOGVkOS0yNmU1LTQ4NGMtOGMzZi1kODA3ZTMzNTE2YmMiLCJyb2xlIjoiY3VzdG9tZXIiLCJpYXQiOjE3NTQzMTA5MjIsImV4cCI6MTc1NDMxMTgyMiwiYXVkIjoiaGFuaWUtc3R1ZGlvLXVzZXJzIiwiaXNzIjoiaGFuaWUtc3R1ZGlvIn0.yweB4RJ-ZvJ1SPNceC6PHNdwa6lPc6kjLbTjQEWe7uI';

  try {
    console.log('📝 1. Testing JWT Token...');
    
    // Decode JWT token (without verification)
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    const payload = JSON.parse(jsonPayload);
    console.log('✅ JWT Payload:', payload);
    
    // Check if token is expired
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      console.log('❌ Token is expired!');
      console.log(`   Current time: ${now}`);
      console.log(`   Expires at: ${payload.exp}`);
      return;
    }

    console.log('✅ Token is valid and not expired');

    console.log('\n📝 2. Testing API Endpoint...');
    
    const response = await axios.get('http://localhost:3000/api/chat/sessions', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ API Response:', response.data);
    console.log('✅ Status:', response.status);

  } catch (error) {
    console.log('❌ Error occurred:');
    
    if (error.response) {
      console.log('   Status:', error.response.status);
      console.log('   Data:', error.response.data);
      console.log('   Headers:', error.response.headers);
    } else if (error.request) {
      console.log('   No response received');
      console.log('   Request:', error.request);
    } else {
      console.log('   Error message:', error.message);
    }

    console.log('\n🔧 Possible Issues:');
    console.log('1. JWT_SECRET mismatch between login and verification');
    console.log('2. Database connection issues');
    console.log('3. Missing environment variables');
    console.log('4. Supabase configuration problems');
    console.log('5. Database table permissions');
    
    console.log('\n🔧 Debug Steps:');
    console.log('1. Check server logs for detailed error');
    console.log('2. Verify JWT_SECRET in .env file');
    console.log('3. Check Supabase connection');
    console.log('4. Verify chat_sessions table exists');
    console.log('5. Check RLS policies on chat_sessions table');
  }
}

debugChatSessions(); 