const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const SALT_ROUNDS = 10;

exports.register = (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: 'Name, email, and password are required' });
  }

  const finalRole = role || 'staff';

  bcrypt.hash(password, SALT_ROUNDS, (err, hash) => {
    if (err) {
      return res.status(500).json({ message: 'Error hashing password' });
    }

    const sql =
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)';
    db.run(sql, [name, email, hash, finalRole], function (err2) {
      if (err2) {
        if (err2.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ message: 'Email already registered' });
        }
        return res.status(500).json({ message: 'Error creating user' });
      }

      return res.status(201).json({
        id: this.lastID,
        name,
        email,
        role: finalRole,
      });
    });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';
  db.get(sql, [email], (err, user) => {
    if (err) return res.status(500).json({ message: 'Error fetching user' });
    if (!user)
      return res.status(400).json({ message: 'Invalid email or password' });

    bcrypt.compare(password, user.password_hash, (err2, same) => {
      if (err2)
        return res.status(500).json({ message: 'Error checking password' });
      if (!same)
        return res.status(400).json({ message: 'Invalid email or password' });

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '8h' }
      );

      return res.json({ token });
    });
  });
};
