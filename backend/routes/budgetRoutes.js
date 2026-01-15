const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const budget = require('../controllers/budgetController');

router.post('/', auth, budget.createBudget);
router.get('/', auth, budget.getBudgets);
router.delete('/:id', auth, budget.deleteBudget);

module.exports = router;
