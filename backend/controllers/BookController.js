const Book = require('../models/Book');
const { isValidBookId, deleteImage } = require('../utilities/bookUtils');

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
  delete bookObject.ratings;
  delete bookObject.averageRating;
  const book = new Book({
    ...bookObject,
    userId: req.auth.userId,
    imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`,
    ratings: [],
    averageRating: 0,
  });
  book.save()
    .then(() => res.status(201).json({ message: 'Livre enregistré.' }))
    .catch((error) => res.status(400).json({ error }));
};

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

exports.modifyBook = (req, res) => {
  if (!isValidBookId(req.params.id)) {
    return res.status(400).json({ message: 'Identifiant de livre invalide.' });
  }
  const bookObject = req.file
    ? {
      ...JSON.parse(req.body.book),
      imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`,
    }
    : {
      ...req.body,
    };
  delete bookObject._id;
  delete bookObject.userId;
  delete bookObject.ratings;
  delete bookObject.averageRating;
  Book.findOne({ _id: req.params.id })
    .then((book) => {
      if (!book) {
        return res.status(404).json({ message: 'Impossible de trouver le livre.' });
      }
      if (book.userId !== req.auth.userId) {
        return res.status(403).json({ message: 'unauthorized request' });
      }
      Book.updateOne({ _id: req.params.id }, { ...bookObject, _id: req.params.id })
        .then(() => {
          if (req.file) {
            deleteImage(book.imageUrl);
          }
          return res.status(200).json({ message: 'Livre modifié' });
        })
        .catch((error) => res.status(400).json({ error }));
    })
    .catch((error) => res.status(500).json({ error }));
};
