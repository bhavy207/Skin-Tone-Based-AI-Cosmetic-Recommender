const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Simple rule-based chat endpoint
app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  let reply = "I'm not sure how to help with that. Can you ask about skin type or cosmetics?";

  if (!message) {
    reply = "Please enter a question about products, your skin type, or how to get started!";
  } else if (/dry skin/i.test(message)) {
    reply = "For dry skin, look for hydrating foundations and avoid powders. Would you like product recommendations?";
  } else if (/oily skin/i.test(message)) {
    reply = "For oily skin, try matte or oil-free products. Need some suggestions?";
  } else if (/combination skin/i.test(message)) {
    reply = "Combination skin benefits from lightweight, balancing products. Want some product ideas?";
  } else if (/foundation/i.test(message)) {
    reply = "Are you looking for a foundation for a specific skin type?";
  } else if (/recommend/i.test(message) && /lipstick/i.test(message)) {
    reply = "For lipstick, try moisturizing formulas if you have dry lips, or long-wear mattes for all-day color!";
  } else if (/hello|hi|hey/i.test(message)) {
    reply = "Hello! Ask me about products, your skin tone, or how to get started!";
  }

  res.json({ reply });
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
