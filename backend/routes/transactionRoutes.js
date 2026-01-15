const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const c = require('../controllers/transactionController');

router.post('/', auth, c.addTransaction);
router.get('/', auth, c.getTransactions);

module.exports = router;
