const db = require('../config/dbUtil.js');

exports.addTransaction = async (req, res) => {
  const { amount, type, description, account_id, category_id, date } = req.body;
  
  // Use provided date or current date
  // Date comes from frontend as YYYY-MM-DD string
  const transactionDate = date || new Date().toISOString().split('T')[0];

  console.log('Adding transaction with date:', transactionDate);

  await db.query(
    `INSERT INTO transactions
     (amount, type, description, account_id, category_id, user_id, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [amount, type, description, account_id, category_id, req.user.id, transactionDate]
  );

  res.json({ message: 'Transaction added' });
};

exports.getTransactions = async (req, res) => {
  const [rows] = await db.query(
    `SELECT t.*, c.name as category_name 
     FROM transactions t
     LEFT JOIN categories c ON t.category_id = c.id
     WHERE t.user_id=?
     ORDER BY t.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
};
