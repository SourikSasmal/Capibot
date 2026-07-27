const axios = require("axios");
require("dotenv").config();

const API_KEY = process.env.GEMINI_API_KEY;

const URL =
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

async function askAI(prompt) {
  try {
    const response = await axios.post(URL, {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    });

    return response.data.candidates[0].content.parts[0].text;
  } catch (err) {
    console.error(err.response?.data || err.message);

    return "Sorry, I couldn't reach Gemini.";
  }
}

module.exports = {
  askAI,
};