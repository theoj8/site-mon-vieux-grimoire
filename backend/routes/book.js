const express = require('express');

const router = express.Router();
const auth = require('../middlewares/authMiddleware.js');
const multer = require('../middlewares/multer-config.js');
const optimizeImage = require('../middlewares/sharp-config.js');
const bookCtrl = require('../controllers/BookController');

router.get('/books', bookCtrl.getAllBooks);
router.get('/books/bestrating', bookCtrl.getBestRating);
router.get('/books/:id', bookCtrl.getOneBook);
router.post('/books', auth, multer, optimizeImage, bookCtrl.createBook);
router.post('/books/:id/rating', auth, bookCtrl.rateBook);
router.delete('/books/:id', auth, bookCtrl.deleteBook),
router.put('/books/:id', auth, multer, optimizeImage, bookCtrl.modifyBook);

module.exports = router;
