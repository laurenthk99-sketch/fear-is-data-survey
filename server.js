const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the survey as the root page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Fear_Is_Data_Survey.html'));
});

// Also serve any other static files if needed
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Fear Is Data survey running on port ${PORT}`);
});
