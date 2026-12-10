const express = require('express');

const app = express();
const cors = require('cors');
const userRoutes = require('./routes/user');

app.use(express.json());
app.use(cors());
app.use('/api/auth', userRoutes);
app.get('/', (req, res) => {
  res.json({ message: 'Nouvelle route' });
});

module.exports = app;
