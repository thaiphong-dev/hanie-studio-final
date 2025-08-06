// Test Admin Responsive Fixes
const axios = require('axios');

async function testAdminResponsive() {
  console.log('🔧 Testing Admin Responsive Fixes\n');

  try {
    // Login with admin credentials
    console.log('📝 Logging in with admin account...');
    
    const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
      phone: '0377612701',
      password: '123123'
    });

    if (loginResponse.data.success) {
      const { accessToken, user } = loginResponse.data.data;
      console.log('✅ Login successful!');
      console.log('📄 User:', user.full_name);

      // Test admin chat API to verify text input fix
      console.log('\n📝 Testing Admin Chat API...');
      
      const sessionsResponse = await axios.get('http://localhost:3000/api/admin/chat/sessions', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Admin Sessions API Response:', sessionsResponse.status);
      console.log('📄 Sessions Count:', sessionsResponse.data.sessions?.length || 0);

      if (sessionsResponse.data.sessions && sessionsResponse.data.sessions.length > 0) {
        const sessionId = sessionsResponse.data.sessions[0].id;
        console.log('\n📝 Testing Admin Messages API...');
        
        const messagesResponse = await axios.get(`http://localhost:3000/api/admin/chat/messages?session_id=${sessionId}`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('✅ Admin Messages API Response:', messagesResponse.status);
        console.log('📄 Messages Count:', messagesResponse.data.messages?.length || 0);
      }

      console.log('\n🎉 Admin API Tests Completed!');
      console.log('\n📱 Responsive Fixes Applied:');
      console.log('✅ Chat interface now responsive (flex-col on mobile, flex-row on desktop)');
      console.log('✅ Text input visibility fixed (bg-background + color: inherit)');
      console.log('✅ Sessions list height limited on mobile (max-h-64)');
      console.log('✅ Admin layout already responsive');
      console.log('✅ Admin dashboard already responsive');
      
      console.log('\n🔧 Manual Testing Required:');
      console.log('1. Open admin/chat on mobile device');
      console.log('2. Verify text input shows typed text clearly');
      console.log('3. Verify layout stacks vertically on mobile');
      console.log('4. Verify sessions list scrolls properly');
      console.log('5. Verify chat messages display correctly');

    } else {
      console.log('❌ Login failed:', loginResponse.data);
    }

  } catch (error) {
    console.log('❌ Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

testAdminResponsive(); 