const express = require('express');

const app = express();
const cors = require('cors');
const userRoutes = require('./routes/user');
const bookRoutes = require('./routes/book');

app.use(express.json());
app.use(cors());
app.use('/api/auth', userRoutes);
app.use('/api/books', bookRoutes);

module.exports = app;
