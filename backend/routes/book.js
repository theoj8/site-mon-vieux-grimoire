const express = require('express');

const router = express.Router();
const auth = require('../middlewares/authMiddleware.js');
const multer = require('../middlewares/multer-config.js');
const optimizeImage = require('../middlewares/sharp-config.js');
const bookCtrl = require('../controllers/BookController');
const deleteCtrl = require('../controllers/deleteBookController.js');

router.get('/', bookCtrl.getAllBooks);
router.get('/:id', bookCtrl.getOneBook);
router.post('/', auth, multer, optimizeImage, bookCtrl.createBook);
router.delete('/:id', auth, deleteCtrl.deleteBook),

module.exports = router;
