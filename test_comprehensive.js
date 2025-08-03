// Comprehensive Authentication System Test
const axios = require('axios');

class AuthTester {
  constructor() {
    this.baseURL = 'http://localhost:3000';
    this.testUser = {
      phone: '0377612701',
      password: 'password123',
      full_name: 'Test User',
      address: 'Test Address'
    };
    this.accessToken = null;
    this.cookies = null;
  }

  async testRegistration() {
    console.log('📝 Testing Registration...');
    try {
      const response = await axios.post(`${this.baseURL}/api/auth/register`, this.testUser);
      
      if (response.data.success) {
        console.log('✅ Registration: SUCCESS');
        console.log('   User ID:', response.data.data.user_id);
        return true;
      } else {
        console.log('❌ Registration: FAILED');
        console.log('   Error:', response.data.message);
        return false;
      }
    } catch (error) {
      console.log('❌ Registration: ERROR');
      console.log('   Error:', error.response?.data?.message || error.message);
      return false;
    }
  }

  async testLogin() {
    console.log('\n🔐 Testing Login...');
    try {
      const response = await axios.post(`${this.baseURL}/api/auth/login`, {
        phone: this.testUser.phone,
        password: this.testUser.password
      });
      
      if (response.data.success) {
        console.log('✅ Login: SUCCESS');
        console.log('   Access Token:', response.data.data.accessToken ? 'PRESENT' : 'MISSING');
        console.log('   User Role:', response.data.data.user.role);
        console.log('   User Name:', response.data.data.user.fullName);
        console.log('   Cookies:', response.headers['set-cookie'] ? 'SET' : 'NOT SET');
        
        this.accessToken = response.data.data.accessToken;
        this.cookies = response.headers['set-cookie'];
        return true;
      } else {
        console.log('❌ Login: FAILED');
        console.log('   Error:', response.data.message);
        return false;
      }
    } catch (error) {
      console.log('❌ Login: ERROR');
      console.log('   Error:', error.response?.data?.message || error.message);
      return false;
    }
  }

  async testProtectedEndpoint() {
    console.log('\n🛡️ Testing Protected Endpoint...');
    try {
      const response = await axios.get(`${this.baseURL}/api/auth/me`, {
        headers: { 'Authorization': `Bearer ${this.accessToken}` }
      });
      
      if (response.data.success) {
        console.log('✅ Protected Endpoint: SUCCESS');
        console.log('   User Phone:', response.data.data.phone);
        console.log('   User Name:', response.data.data.fullName);
        return true;
      } else {
        console.log('❌ Protected Endpoint: FAILED');
        console.log('   Error:', response.data.message);
        return false;
      }
    } catch (error) {
      console.log('❌ Protected Endpoint: ERROR');
      console.log('   Error:', error.response?.data?.message || error.message);
      return false;
    }
  }

  async testTokenRefresh() {
    console.log('\n🔄 Testing Token Refresh...');
    try {
      const response = await axios.post(`${this.baseURL}/api/auth/refresh`, {}, {
        headers: { 'Cookie': this.cookies?.join('; ') || '' }
      });
      
      if (response.data.success) {
        console.log('✅ Token Refresh: SUCCESS');
        console.log('   New Access Token:', response.data.data.accessToken ? 'PRESENT' : 'MISSING');
        this.accessToken = response.data.data.accessToken;
        return true;
      } else {
        console.log('❌ Token Refresh: FAILED');
        console.log('   Error:', response.data.message);
        return false;
      }
    } catch (error) {
      console.log('❌ Token Refresh: ERROR');
      console.log('   Error:', error.response?.data?.message || error.message);
      return false;
    }
  }

  async testLogout() {
    console.log('\n🚪 Testing Logout...');
    try {
      const response = await axios.post(`${this.baseURL}/api/auth/logout`, {}, {
        headers: { 'Cookie': this.cookies?.join('; ') || '' }
      });
      
      console.log('✅ Logout: SUCCESS');
      console.log('   Response:', response.data.message);
      return true;
    } catch (error) {
      console.log('❌ Logout: ERROR');
      console.log('   Error:', error.response?.data?.message || error.message);
      return false;
    }
  }

  async testAccessAfterLogout() {
    console.log('\n🔒 Testing Access After Logout...');
    try {
      await axios.get(`${this.baseURL}/api/auth/me`, {
        headers: { 'Authorization': `Bearer ${this.accessToken}` }
      });
      console.log('❌ Access After Logout: SHOULD FAIL - Token still works');
      return false;
    } catch (error) {
      console.log('✅ Access After Logout: CORRECTLY BLOCKED');
      console.log('   Error:', error.response?.data?.message || error.message);
      return true;
    }
  }

  async testUIEndpoints() {
    console.log('\n🎨 Testing UI Endpoints...');
    const endpoints = [
      { path: '/', name: 'Homepage' },
      { path: '/login', name: 'Login Page' },
      { path: '/register', name: 'Register Page' },
      { path: '/services', name: 'Services Page' },
      { path: '/gallery', name: 'Gallery Page' },
      { path: '/about', name: 'About Page' },
      { path: '/contact', name: 'Contact Page' },
    ];

    for (const endpoint of endpoints) {
      try {
        const response = await axios.get(`${this.baseURL}${endpoint.path}`);
        if (response.status === 200) {
          console.log(`✅ ${endpoint.name}: SUCCESS (${response.status})`);
        } else {
          console.log(`⚠️ ${endpoint.name}: UNEXPECTED STATUS (${response.status})`);
        }
      } catch (error) {
        console.log(`❌ ${endpoint.name}: ERROR (${error.response?.status || 'NO RESPONSE'})`);
      }
    }
  }

  async runAllTests() {
    console.log('🧪 Comprehensive Authentication System Test\n');
    console.log('=' .repeat(50));

    const results = {
      registration: await this.testRegistration(),
      login: await this.testLogin(),
      protectedEndpoint: await this.testProtectedEndpoint(),
      tokenRefresh: await this.testTokenRefresh(),
      logout: await this.testLogout(),
      accessAfterLogout: await this.testAccessAfterLogout(),
    };

    console.log('\n' + '=' .repeat(50));
    console.log('📊 Test Results Summary:');
    console.log('=' .repeat(50));
    
    Object.entries(results).forEach(([test, passed]) => {
      const status = passed ? '✅ PASS' : '❌ FAIL';
      const testName = test.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      console.log(`${status} ${testName}`);
    });

    const passedTests = Object.values(results).filter(Boolean).length;
    const totalTests = Object.keys(results).length;
    const successRate = ((passedTests / totalTests) * 100).toFixed(1);

    console.log('\n' + '=' .repeat(50));
    console.log(`🎯 Overall Success Rate: ${successRate}% (${passedTests}/${totalTests})`);
    
    if (successRate === '100.0') {
      console.log('🎉 All tests passed! System is working correctly.');
    } else {
      console.log('⚠️ Some tests failed. Please check the errors above.');
    }

    console.log('\n' + '=' .repeat(50));
    await this.testUIEndpoints();
  }
}

// Run the comprehensive test
const tester = new AuthTester();
tester.runAllTests().catch(console.error); 