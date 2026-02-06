import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/profile', async (req, res) => {
  const result = await query(
    `SELECT balance, total_bet, total_withdraw
     FROM users
     WHERE id = $1`,
    [req.user.userId]
  );
  return res.json({ wallet: result.rows[0] });
});

router.post('/bind', async (req, res) => {
  const { walletAddress } = req.body;
  if (!walletAddress) {
    return res.status(400).json({ error: 'Wallet address required' });
  }
  await query('UPDATE users SET solana_wallet = $1 WHERE id = $2', [walletAddress, req.user.userId]);
  return res.json({ status: 'bound' });
});

router.get('/transactions', async (req, res) => {
  const result = await query(
    `SELECT id, type, amount, status, tx_hash, created_at
     FROM transactions
     WHERE user_id = $1
     ORDER BY created_at DESC
     LIMIT 50`,
    [req.user.userId]
  );
  return res.json({ transactions: result.rows });
});

export default router;
