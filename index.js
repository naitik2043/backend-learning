require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('🚀 Backend server is up and running successfully');
});

app.get('/twitter', (req, res) => {
  res.send('Official Twitter handle: @naitikdotcom');
});

app.get('/login', (req, res) => {
  res.send('<h1>🔐 Authentication required. Please login via the client application.</h1>');
});

app.get('/youtube', (req, res) => {
  res.send('<h2>📺 Official Channel: KIET Group of Institutions</h2>');
});

app.get('/about', (req, res) => {
  res.send('This backend service is developed using Express.js following standard REST API practices.');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});