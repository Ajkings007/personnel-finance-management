const db = require('../config/dbUtil.js');

exports.createAccount = async (req, res) => {
  const { name, type, balance } = req.body;

  await db.query(
    'INSERT INTO accounts (name, type, balance, user_id) VALUES (?, ?, ?, ?)',
    [name, type, balance, req.user.id]
  );

  res.json({ message: 'Account created' });
};

exports.getAccounts = async (req, res) => {
  const [rows] = await db.query(
    'SELECT * FROM accounts WHERE user_id=?',
    [req.user.id]
  );
  res.json(rows);
};
