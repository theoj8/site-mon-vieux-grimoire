const Book = require('../models/Book');
const { isValidBookId, deleteImage } = require('../utilities/bookUtils');

exports.deleteBook = (req, res) => {
  if (!isValidBookId(req.params.id)) {
    return res.status(400).json({ message: 'Identifiant de livre invalide.' });
  }
  Book.findOne({ _id: req.params.id })
    .then((book) => {
      if (!book) {
        return res.status(404).json({ message: 'Impossible de trouver le livre.' });
      }
      if (book.userId !== req.auth.userId) {
        return res.status(403).json({ message: 'unauthorized request' });
      }
      Book.deleteOne({ _id: req.params.id })
        .then(() => {
          deleteImage(book.imageUrl);
          res.status(200).json({ message: 'Livre supprimé' });
        })
        .catch((error) => res.status(500).json({ error }));
    })
    .catch((error) => res.status(500).json({ error }));
};
