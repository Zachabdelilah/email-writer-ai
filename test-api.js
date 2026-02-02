// Simple test script to verify the API is working
// Run with: node test-api.js

async function testAPI() {
  console.log('🧪 Testing EmailGenius API...\n');

  try {
    const response = await fetch('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        templateType: 'cold-outreach',
        inputs: {
          recipientName: 'Test User',
          companyName: 'Test Company',
          offering: 'Amazing product',
          cta: 'Schedule a call',
        },
      }),
    });

    console.log('📡 Response Status:', response.status);

    const data = await response.json();

    if (response.ok) {
      console.log('✅ SUCCESS! API is working correctly.\n');
      console.log('📧 Generated Email:');
      console.log('─'.repeat(60));
      console.log(data.email);
      console.log('─'.repeat(60));
    } else {
      console.log('❌ ERROR:', data.error);
    }
  } catch (error) {
    console.log('❌ FAILED:', error.message);
    console.log('\n💡 Make sure your dev server is running: npm run dev');
  }
}

testAPI();
