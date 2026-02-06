import { Router } from 'express';
import { query } from '../db.js';
import { authorizeAdmin } from '../middleware/auth.js';

const router = Router();

router.use(authorizeAdmin);

router.get('/users', async (req, res) => {
  const result = await query(
    `SELECT id, email, solana_wallet, balance, total_bet, total_withdraw, created_at, status
     FROM users
     ORDER BY created_at DESC`
  );
  return res.json({ users: result.rows });
});

router.post('/users/:id/adjust-balance', async (req, res) => {
  const { amount, reason } = req.body;
  const userId = req.params.id;
  if (!amount || !reason) {
    return res.status(400).json({ error: 'Amount and reason are required' });
  }
  await query('SELECT handle_admin_balance_adjustment($1, $2, $3, $4)', [
    req.user.userId,
    userId,
    amount,
    reason
  ]);
  return res.json({ status: 'ok' });
});

router.get('/rounds', async (req, res) => {
  const result = await query(
    `SELECT id, total_bank, fee_amount, winner_user_id, started_at, ended_at
     FROM rounds
     ORDER BY created_at DESC
     LIMIT 100`
  );
  return res.json({ rounds: result.rows });
});

router.get('/transactions', async (req, res) => {
  const result = await query(
    `SELECT id, user_id, type, amount, status, tx_hash, created_at
     FROM transactions
     ORDER BY created_at DESC
     LIMIT 100`
  );
  return res.json({ transactions: result.rows });
});

router.get('/finance', async (req, res) => {
  const totalFee = await query('SELECT COALESCE(SUM(fee_amount), 0) AS total_fee FROM rounds');
  return res.json({
    totalFee: totalFee.rows[0].total_fee
  });
});

export default router;
