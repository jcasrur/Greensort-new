// test_signup.js
const fetch = require('node-fetch'); // If this fails, just use the curl command below
// Or just use the native fetch if you are on Node 18+

async function testSignup() {
    const response = await fetch('http://localhost:3000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: "testuser@gmail.com",
            password: "password123"
        })
    });
    
    const data = await response.json();
    console.log(data);
}

testSignup();