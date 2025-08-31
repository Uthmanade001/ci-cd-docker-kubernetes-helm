// Placeholder backend application
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the backend service!' });
});

app.listen(PORT, () => {
  console.log(`Backend service running on port ${PORT}`);
});
