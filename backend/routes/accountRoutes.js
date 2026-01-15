const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const c = require('../controllers/accountController');

router.post('/', auth, c.createAccount);
router.get('/', auth, c.getAccounts);

module.exports = router;
