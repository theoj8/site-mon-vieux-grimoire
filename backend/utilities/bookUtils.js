const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

exports.isValidBookId = (bookId) => mongoose.isValidObjectId(bookId);
exports.deleteImage = (imageUrl) => {
  const filename = imageUrl.split('/images/')[1];
  fs.unlink(path.join('images', filename), (error) => {
    if (error) {
      console.error('Suppression de l\'image impossible:', error);
    }
  });
};
