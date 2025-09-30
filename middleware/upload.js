const multer = require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'images/users'),
  filename: (req, file, cb) => {
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    const safe = file.originalname.replace(/[^\w.-]/g, '_');
    cb(null, `${ts}-${safe}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ok = ['image/png', 'image/jpeg', 'image/webp'].includes(file.mimetype);
  ok ? cb(null, true) : cb(Object.assign(new Error('INVALID_FILE_TYPE'), { status: 400, code: 'INVALID_FILE_TYPE' }));
};

module.exports = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
});
