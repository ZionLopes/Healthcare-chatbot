const express = require('express');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static('public'));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY.trim());

app.post('/chat', async (req, res) => {
    try {
        const model = genAI.getGenerativeModel({ 
            model: "gemini-3-flash-preview",
            systemInstruction: "You are Healthcare Chatbot. Provide professional advice without using bold markdown (asterisks). Always include a disclaimer."
        });

        const result = await model.generateContent(req.body.message);
        let text = result.response.text();

        // Remove all '*' characters for a clean outcome format
        const cleanText = text.replace(/\*/g, '');

        res.json({ reply: cleanText });
    } catch (error) {
        res.status(500).json({ reply: "Connection error." });
    }
});

app.listen(3000, () => console.log('Server live at http://localhost:3000'));