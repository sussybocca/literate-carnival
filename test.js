const fetch = require('node-fetch');

async function testAI() {
  const response = await fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Hello AI!" })
  });
  const data = await response.json();
  console.log("AI replied:", data.reply);
}

testAI();
