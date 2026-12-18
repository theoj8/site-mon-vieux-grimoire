const mongoose = require('mongoose');

exports.isValidBookId = (bookId) => mongoose.isValidObjectId(bookId);
