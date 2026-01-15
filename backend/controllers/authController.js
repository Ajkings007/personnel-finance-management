const db = require('../config/dbUtil.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = 'simpleSecretKey';

exports.register = async (req, res) => {
  try {
    console.log('REQ BODY:', req.body); // 🔍 debug

    const { email, password, name } = req.body;

    // ✅ validation (VERY important)
    if (!email || !password || !name) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (typeof password !== 'string') {
      return res.status(400).json({ message: 'Password must be a string' });
    }

    const hash = await bcrypt.hash(password, 10);

    const result = await db.query(
      'INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)',
      [email, hash, name]
    );

    // Get the newly created user
    const userId = result[0].insertId;
    
    // Create token
    const token = jwt.sign(
      { id: userId },
      SECRET,
      { expiresIn: '1d' }
    );

    res.json({ 
      message: 'User registered',
      token,
      user: { id: userId, email, name }
    });

  } catch (err) {
    console.error('REGISTER ERROR:', err);

    // duplicate email handling
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already exists' });
    }

    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const [rows] = await db.query(
      'SELECT * FROM users WHERE email=?',
      [email]
    );

    if (!rows.length) {
      return res.status(401).json({ message: 'Invalid login' });
    }

    const valid = await bcrypt.compare(password, rows[0].password_hash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid login' });
    }

    const token = jwt.sign(
      { id: rows[0].id },
      SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token });

  } catch (err) {
    console.error('LOGIN ERROR:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
