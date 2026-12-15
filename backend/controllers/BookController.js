const Book = require('../models/Book');

exports.getAllBooks = (_req, res) => {
  Book.find()
    .then((books) => res.status(200).json(books))
    .catch((error) => res.status(500).json({ error }));
};

exports.getOneBook = (req, res) => {
  Book.findOne({ _id: req.params.id })
    .then((book) => {
      if (!book) {
        return res.status(404).json({ message: 'Livre introuvable' });
      }
      return res.status(200).json(book);
    })
    .catch((error) => {
      if (error.name === 'CastError') {
        return res
          .status(400)
          .json({ message: 'Identifiant de livre invalide' });
      }
      return res.status(500).json({ error });
    });
};
