const db = require('../config/dbUtil.js');


exports.createRecurring = async (req, res) => {
  const {
    account_id,
    type,
    amount,
    description,
    frequency,
    next_occurrence,
    end_date,
    category_id
  } = req.body;

  try {
    await db.query(
      `INSERT INTO recurring_transactions
       (account_id, type, amount, description, frequency,
        next_occurrence, end_date, category_id, user_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        account_id,
        type,
        amount,
        description,
        frequency,
        next_occurrence,
        end_date,
        category_id,
        req.user.id
      ]
    );

    res.json({ message: 'Recurring transaction created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getRecurring = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM recurring_transactions WHERE user_id = ?',
      [req.user.id]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.deleteRecurring = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query(
      'DELETE FROM recurring_transactions WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    res.json({ message: 'Recurring transaction deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
