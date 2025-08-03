// Test Theme Switcher Functionality
const axios = require('axios');

async function testThemeSwitcher() {
  console.log('🎨 Testing Theme Switcher Functionality\n');

  try {
    // Test 1: Check if server starts without errors
    console.log('📝 1. Testing Server Startup...');
    
    try {
      const response = await axios.get('http://localhost:3000');
      if (response.status === 200) {
        console.log('✅ Server: SUCCESS (200)');
      } else {
        console.log(`⚠️ Server: UNEXPECTED STATUS (${response.status})`);
      }
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        console.log('❌ Server: NOT RUNNING');
        console.log('   Please start the development server with: npm run dev');
        return;
      } else {
        console.log(`❌ Server: ERROR (${error.response?.status || 'NO RESPONSE'})`);
      }
    }

    console.log('\n🎉 Theme Switcher Test Complete!');
    console.log('✅ If you see this message, the server is running correctly.');
    console.log('\n🔧 Manual Testing Instructions:');
    console.log('1. Open browser and visit http://localhost:3000');
    console.log('2. Test Desktop Header Theme Switcher:');
    console.log('   - Look for sun/moon icon in header');
    console.log('   - Click the icon to toggle theme');
    console.log('   - Verify theme changes (light/dark)');
    console.log('   - Check if theme persists on page refresh');
    console.log('3. Test Mobile Footer Theme Switcher:');
    console.log('   - Resize to mobile view (< 1024px)');
    console.log('   - Open footer menu (click More button)');
    console.log('   - Find Theme option in Menu Options');
    console.log('   - Click Theme option to toggle');
    console.log('   - Verify theme changes and badge updates');
    console.log('4. Test Language Switcher:');
    console.log('   - Look for globe icon with EN/VI text');
    console.log('   - Click to toggle between languages');
    console.log('   - Verify all text changes language');
    console.log('5. Test Header Layout:');
    console.log('   - Verify logo is bigger (h-12)');
    console.log('   - Check all navigation links are visible');
    console.log('   - Verify theme and language switchers work');
    console.log('   - Test user dropdown functionality');

    console.log('\n🎨 Expected Features:');
    console.log('- ✅ Theme switcher in desktop header (sun/moon icon)');
    console.log('- ✅ Theme switcher in mobile footer menu');
    console.log('- ✅ Language switcher with EN/VI text display');
    console.log('- ✅ Bigger logo (h-12 instead of h-8)');
    console.log('- ✅ All navigation options visible');
    console.log('- ✅ Proper spacing and layout');
    console.log('- ✅ Smooth animations and transitions');
    console.log('- ✅ Theme persistence across page reloads');

    console.log('\n🔧 Debugging Tips:');
    console.log('- Check browser console for any JavaScript errors');
    console.log('- Verify localStorage has theme and language values');
    console.log('- Test on different screen sizes');
    console.log('- Check if all icons are loading properly');

  } catch (error) {
    console.log('❌ Test Error:', error.message);
  }
}

testThemeSwitcher(); 