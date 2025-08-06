// Create Admin User
const axios = require('axios');

async function createAdminUser() {
  console.log('🔧 Creating Admin User\n');

  try {
    // Register admin user
    console.log('📝 Registering admin user...');
    
    const registerResponse = await axios.post('http://localhost:3000/api/auth/register', {
      phone: '0123456789',
      password: 'admin123456',
      full_name: 'Hanie Admin',
      role: 'admin'
    });

    if (registerResponse.data.success) {
      console.log('✅ Admin user created successfully!');
      console.log('📄 Response:', JSON.stringify(registerResponse.data, null, 2));

      // Try to login with the new admin
      console.log('\n📝 Logging in with new admin...');
      
      const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
        phone: '0123456789',
        password: 'admin123456'
      });

      if (loginResponse.data.success) {
        const { accessToken, user } = loginResponse.data.data;
        console.log('✅ Login successful!');
        console.log('📄 User:', user);
        console.log('🔑 Access Token:', accessToken.substring(0, 50) + '...');

        // Test admin API
        console.log('\n📝 Testing Admin API...');
        
        const response = await axios.get('http://localhost:3000/api/admin/chat/sessions', {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('✅ Admin API Response:', response.status);
        console.log('📄 Data:', JSON.stringify(response.data, null, 2));

      } else {
        console.log('❌ Login failed:', loginResponse.data);
      }

    } else {
      console.log('❌ Registration failed:', registerResponse.data);
    }

  } catch (error) {
    console.log('❌ Error:', error.response?.status);
    console.log('📄 Error Data:', JSON.stringify(error.response?.data, null, 2));
  }
}

createAdminUser(); 