// server.js
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors()); // allow your website to call this server
app.use(express.json());

const HF_TOKEN = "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";
const HF_API_URL = "https://api-inference.huggingface.co/models/driaforall/mem-agent";

app.post('/chat', async (req, res) => {
    const message = req.body.message;
    if (!message) return res.status(400).json({ error: "No message provided" });

    try {
        const response = await fetch(HF_API_URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${HF_TOKEN}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ inputs: message }),
            // timeout in case model takes too long
        });

        const data = await response.json();
        let reply = "⚠️ No response from AI";

        // Handle multiple possible response formats
        if (Array.isArray(data) && data.length > 0) {
            if (data[0].generated_text) reply = data[0].generated_text; // typical for text-gen models
            else if (typeof data[0] === "string") reply = data[0];       // sometimes returns string directly
            else if (data[0].generated_texts && data[0].generated_texts.length > 0) {
                reply = data[0].generated_texts[0];
            }
        } else if (typeof data === "string") {
            reply = data;
        }

        res.json({ reply });
    } catch (err) {
        console.error("Error fetching AI response:", err);
        res.status(500).json({ error: "AI server error", details: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
