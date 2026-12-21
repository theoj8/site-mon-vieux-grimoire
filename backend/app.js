const express = require('express');
const path = require('path');

const app = express();
const cors = require('cors');
const userRoutes = require('./routes/user');
const bookRoutes = require('./routes/book');

app.use(express.json());
app.use(cors());
app.use('/api/auth', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/images', express.static(path.join(__dirname, 'images')));
app.get('/', (req, res) => {
  res.json({ message: 'Nouvelle route' });
});

module.exports = app;
