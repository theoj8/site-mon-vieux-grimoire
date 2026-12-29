const express = require('express');

const router = express.Router();
const auth = require('../middlewares/authMiddleware.js');
const multer = require('../middlewares/multer-config.js');
const optimizeImage = require('../middlewares/sharp-config.js');
const bookCtrl = require('../controllers/BookController');

router.get('/', bookCtrl.getAllBooks);
router.get('/', bookCtrl.getBestRating);
router.get('/:id', bookCtrl.getOneBook);
router.post('/', auth, multer, optimizeImage, bookCtrl.createBook);
router.post('/:id/rating', auth, bookCtrl.rateBook);
router.delete('/:id', auth, bookCtrl.deleteBook),
router.put('/:id', auth, multer, optimizeImage, bookCtrl.modifyBook);

module.exports = router;
