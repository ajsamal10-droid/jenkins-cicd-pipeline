const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello from jenkins-demo-app! Deployed via Jenkins CI/CD (auto-triggered) 🚀');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

module.exports = app;
