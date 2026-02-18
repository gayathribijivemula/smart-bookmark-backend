
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let bookmarks = []; // Temporary in-memory storage

// Get all bookmarks
app.get('/bookmarks', (req, res) => {
  res.json(bookmarks);
});

// Add a bookmark
app.post('/bookmarks', (req, res) => {
  const { title, url } = req.body;
  const id = Date.now();
  bookmarks.push({ id, title, url });
  res.json({ message: 'Bookmark added', id });
});

// Update a bookmark
app.put('/bookmarks/:id', (req, res) => {
  const { id } = req.params;
  const { title, url } = req.body;
  bookmarks = bookmarks.map(b => b.id == id ? { id: Number(id), title, url } : b);
  res.json({ message: 'Bookmark updated' });
});

// Delete a bookmark
app.delete('/bookmarks/:id', (req, res) => {
  const { id } = req.params;
  bookmarks = bookmarks.filter(b => b.id != id);
  res.json({ message: 'Bookmark deleted' });
});

app.listen(5000, () => console.log('Server running on port 5000'));
