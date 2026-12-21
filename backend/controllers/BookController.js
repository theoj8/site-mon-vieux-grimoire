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

exports.createBook = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Veuillez ajouter une image.' });
  }
  const bookObject = JSON.parse(req.body.book);
  delete bookObject._id;
  delete bookObject.userId;
  const book = new Book({
    ...bookObject,
    userId: req.auth.userId,
    imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`,
    ratings: [],
    averageRating: 0,
  });
  book.save()
    .then(() => res.status(201).json({ message: 'Livre enregistré.' })) //
    .catch((error) => res.status(400).json({ error }));
};
