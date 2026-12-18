const Book = require('../models/Book');
const { isValidBookId } = require('../utilities/bookUtils');

exports.getAllBooks = (_req, res) => {
  Book.find()
    .then((books) => res.status(200).json(books))
    .catch((error) => res.status(500).json({ error }));
};

exports.getOneBook = (req, res) => {
  if (!isValidBookId(req.params.id)) {
    return res.status(400).json({ message: 'Identifiant de livre invalide' });
  }
  Book.findOne({ _id: req.params.id })
    .then((book) => {
      if (!book) {
        return res.status(404).json({ message: 'Livre introuvable' });
      }
      return res.status(200).json(book);
    })
    .catch((error) => res.status(500).json({ error }));
};
