// Test Admin API
const axios = require('axios');

async function testAdminAPI() {
  console.log('🔧 Testing Admin API\n');

  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMzVjYmJhOC00MmNhLTRmMzYtODc4MS0yYWU2MDdlMWZhNDEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3NTQzMjAxMTAsImV4cCI6MTc1NDMyMTAxMCwiYXVkIjoiaGFuaWUtc3R1ZGlvLXVzZXJzIiwiaXNzIjoiaGFuaWUtc3R1ZGlvIn0.2fvkmIduSIrzyex7hnZn7i35GXpqITis2QH1l0MJc6Y';
  const sessionId = '48db2166-1683-43a5-959f-39d6bbd59cb6';

  try {
    console.log('📝 Testing Admin Chat Messages API...');
    
    const response = await axios.get(`http://localhost:3000/api/admin/chat/messages?session_id=${sessionId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ API Response:', response.status);
    console.log('📄 Data:', JSON.stringify(response.data, null, 2));

  } catch (error) {
    console.log('❌ API Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }

  try {
    console.log('\n📝 Testing Admin Chat Sessions API...');
    
    const response = await axios.get('http://localhost:3000/api/admin/chat/sessions', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ API Response:', response.status);
    console.log('📄 Data:', JSON.stringify(response.data, null, 2));

  } catch (error) {
    console.log('❌ API Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

testAdminAPI(); 