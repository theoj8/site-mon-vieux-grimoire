const express = require('express');
const auth = require('../middlewares/authMiddleware');

const router = express.Router();
const bookCtrl = require('../controllers/BookController');

router.get('/', auth, bookCtrl.getAllBooks);
// router.get('/', bookCtrl.getAllBooks);
router.get('/:id', bookCtrl.getOneBook);

module.exports = router;
