const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Serve static files
app.use(express.static(path.join(__dirname)));

// Examples list endpoint
app.get('/examples-list', (req, res) => {
  const examplesDir = path.join(__dirname, 'examples');
  try {
    const files = fs.readdirSync(examplesDir).filter(f => f.endsWith('.json'));
    const examples = files.map(filename => ({
      name: filename.replace('.json', '').replace(/_/g, ' ').replace(/-/g, ' '),
      filename: filename
    }));
    res.json(examples);
  } catch (error) {
    res.status(500).json({ error: 'Could not read examples' });
  }
});

// Individual example endpoint
app.get('/examples/:filename', (req, res) => {
  const filename = req.params.filename;
  if (!filename.endsWith('.json') || filename.includes('..')) {
    return res.status(400).json({ error: 'Invalid filename' });
  }
  const filepath = path.join(__dirname, 'examples', filename);
  try {
    const data = fs.readFileSync(filepath, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(404).json({ error: 'Example not found' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`blogProg server running on http://0.0.0.0:${PORT}`);
});
