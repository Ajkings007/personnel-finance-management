const db = require('../config/dbUtil.js');

exports.createCategory = async (req, res) => {
  const { name, type } = req.body;

  await db.query(
    'INSERT INTO categories (name, type, user_id) VALUES (?, ?, ?)',
    [name, type, req.user.id]
  );

  res.json({ message: 'Category created' });
};

exports.getCategories = async (req, res) => {
  const [rows] = await db.query(
    'SELECT * FROM categories WHERE user_id=?',
    [req.user.id]
  );
  res.json(rows);
};
