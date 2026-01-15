const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const c = require('../controllers/categoryController');

router.post('/', auth, c.createCategory);
router.get('/', auth, c.getCategories);

module.exports = router;

