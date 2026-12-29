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

exports.rateBook = (req, res) => {
  if (!isValidBookId(req.params.id)) {
    return res.status(400).json({ message: 'Identifiant de livre invalide.' });
  }
  const grade = req.body.rating;
  if (typeof grade !== 'number' || grade < 0 || grade > 5) {
    return res.status(400).json({ message: 'La note doit être comprise entre 0 et 5.' });
  }
  Book.findOne({ _id: req.params.id })
    .then((book) => {
      if (!book) {
        return res.status(404).json({ message: 'Livre introuvable' });
      }
      if (book.userId === req.auth.userId) {
        return res.status(403).json({ message: "Vous n'avez pas la possibilité de noter votre propre livre" });
      }
      const alreadyRated = book.ratings.some((rating) => rating.userId === req.auth.userId);
      if (alreadyRated) {
        return res.status(409).json({ message: 'Vous avez déjà noté ce livre' });
      }
      book.ratings.push({ userId: req.auth.userId, grade: req.body.rating });
      const total = book.ratings.reduce((sum, rating) => sum + rating.grade, 0);
      book.averageRating = total / book.ratings.length;
      book.save().then((updateBook) => res.status(200).json(updateBook))
        .catch((error) => res.status(400).json({ error }));
    })
    .catch((error) => res.status(500).json({ error }));
};

exports.getBestRating = (_req, res) => {
  Book.find()
    .sort({ averageRating: -1 })
    .limit(3)
    .then((books) => res.status(200).json(books))
    .catch((error) => res.status(500).json({ error }));
};
