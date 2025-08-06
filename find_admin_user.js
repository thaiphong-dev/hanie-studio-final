// Find Admin User
const axios = require('axios');

async function findAdminUser() {
  console.log('🔧 Finding Admin User\n');

  try {
    // Try common admin credentials
    const adminCredentials = [
      { phone: 'admin', password: 'admin' },
      { phone: 'admin@hanie.com', password: 'admin123' },
      { phone: 'hanie', password: 'hanie123' },
      { phone: '0377612701', password: '123213' },
      { phone: '0123456789', password: 'admin123456' },
      { phone: '0967273066', password: 'hanie2024' },
      { phone: 'admin', password: '123456' },
      { phone: 'hanie', password: 'hanie' }
    ];

    for (let i = 0; i < adminCredentials.length; i++) {
      const cred = adminCredentials[i];
      console.log(`📝 Trying ${i + 1}/${adminCredentials.length}: ${cred.phone}`);
      
      try {
        const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
          phone: cred.phone,
          password: cred.password
        });

        if (loginResponse.data.success) {
          const { accessToken, user } = loginResponse.data.data;
          console.log('✅ Login successful!');
          console.log('📄 User:', user);

          // Test debug API to check role
          const debugResponse = await axios.get('http://localhost:3000/api/debug/user-role', {
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json'
            }
          });

          console.log('📄 Debug Data:', JSON.stringify(debugResponse.data, null, 2));

          if (debugResponse.data.user.isAdmin) {
            console.log('🎉 Found admin user!');
            console.log('📱 Phone:', cred.phone);
            console.log('🔑 Password:', cred.password);
            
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

            return { accessToken, user, credentials: cred };
          } else {
            console.log('❌ User is not admin');
          }
        }
      } catch (error) {
        console.log('❌ Login failed for this account');
      }
    }

    console.log('❌ No admin user found with common credentials');

  } catch (error) {
    console.log('❌ Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

findAdminUser(); 