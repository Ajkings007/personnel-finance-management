const db = require('../config/dbUtil.js');


exports.createBudget = async (req, res) => {
  const { category_id, amount, period, start_date, end_date } = req.body;

  try {
    await db.query(
      `INSERT INTO budgets
       (category_id, amount, period, start_date, end_date, user_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [category_id, amount, period, start_date, end_date, req.user.id]
    );

    res.json({ message: 'Budget created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getBudgets = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM budgets WHERE user_id = ?',
      [req.user.id]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.deleteBudget = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query(
      'DELETE FROM budgets WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    res.json({ message: 'Budget deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
