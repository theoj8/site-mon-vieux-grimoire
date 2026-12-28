const multer = require('multer');

const MIME_TYPES = {
  'image/jpg': 'jpg',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const storage = multer.memoryStorage();

const fileFilter = (_req, file, callback) => {
  if (MIME_TYPES[file.mimetype]) {
    callback(null, true);
  } else {
    callback(new Error('Format d\'image non supporté. Les formats acceptés : jpg, jpeg, png et webp.'));
  }
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 10 * 1024 * 1024 } }).single('image');

module.exports = (req, res, next) => {
  upload(req, res, (error) => {
    if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ message: 'Image trop volumineuse (10mo maximum)' });
    }
    if (error) {
      return res.status(415).json({ message: error.message });
    }
    next();
  });
};
