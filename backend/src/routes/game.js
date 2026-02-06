import { Router } from 'express';
import { getCurrentRound, placeStake } from '../services/gameService.js';

const router = Router();

router.get('/round', async (req, res) => {
  const round = await getCurrentRound();
  return res.json({ round });
});

router.post('/stake', async (req, res) => {
  const { amount } = req.body;
  if (!amount || Number(amount) <= 0) {
    return res.status(400).json({ error: 'Invalid stake amount' });
  }
  await placeStake({ userId: req.user.userId, amount });
  return res.status(201).json({ status: 'queued' });
});

export default router;
