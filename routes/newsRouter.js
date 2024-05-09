
const express = require('express');
const router = express.Router();
const multer = require('multer');
const uploads = multer();
const { body } = require('express-validator');
const NewsController = require('../controllers/News/NewsController');
const authMiddleware = require('../middleware/authMiddleware');
const checkRolesMiddleware = require('../middleware/checkRolesMiddleware');


router.get('/', uploads.none(), NewsController.getAll);
router.get('/:id', uploads.none(), NewsController.getId);

router.post('/create', authMiddleware, checkRolesMiddleware(["admin"]), uploads.none(), NewsController.create);

module.exports = router;