const express = require('express');
const app = express();
const port = 5000;

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello World from Node.js API!' });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

