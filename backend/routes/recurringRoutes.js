const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const recurring = require('../controllers/recurringController');

router.post('/', auth, recurring.createRecurring);
router.get('/', auth, recurring.getRecurring);
router.delete('/:id', auth, recurring.deleteRecurring);

module.exports = router;
