import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../db.js';
import { sendVerificationEmail } from '../services/email.js';

const router = Router();

router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.rows.length) {
    return res.status(409).json({ error: 'User already exists' });
  }
  const hash = await bcrypt.hash(password, 10);
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const user = await query(
    `INSERT INTO users (email, password_hash, status, role, verification_code)
     VALUES ($1, $2, 'pending', 'user', $3)
     RETURNING id, email`,
    [email, hash, code]
  );

  await sendVerificationEmail(email, code);

  return res.status(201).json({ userId: user.rows[0].id });
});

router.post('/verify', async (req, res) => {
  const { email, code } = req.body;
  const result = await query('SELECT id, verification_code FROM users WHERE email = $1', [email]);
  if (!result.rows.length) {
    return res.status(404).json({ error: 'User not found' });
  }
  if (result.rows[0].verification_code !== code) {
    return res.status(400).json({ error: 'Invalid verification code' });
  }
  await query(
    "UPDATE users SET status = 'active', verification_code = NULL WHERE email = $1",
    [email]
  );
  return res.json({ status: 'verified' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const result = await query('SELECT id, password_hash, status, role FROM users WHERE email = $1', [email]);
  if (!result.rows.length) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const user = result.rows[0];
  if (user.status !== 'active') {
    return res.status(403).json({ error: 'Account not active' });
  }
  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '12h'
  });
  return res.json({ token });
});

export default router;
