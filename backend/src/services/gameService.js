import { query } from '../db.js';

export async function placeStake({ userId, amount }) {
  return query('SELECT handle_place_stake($1, $2) AS round_id', [userId, amount]);
}

export async function getCurrentRound() {
  const result = await query(
    `SELECT r.id, r.status, r.started_at, r.ends_at, r.total_bank,
            json_agg(json_build_object('userId', s.user_id, 'amount', s.amount)) AS stakes
     FROM rounds r
     LEFT JOIN stakes s ON s.round_id = r.id
     WHERE r.status IN ('waiting', 'running')
     GROUP BY r.id
     ORDER BY r.created_at DESC
     LIMIT 1`
  );
  return result.rows[0];
}

export function pickWinner(stakes) {
  const total = stakes.reduce((sum, stake) => sum + Number(stake.amount), 0);
  const roll = Math.random() * total;
  let cumulative = 0;
  for (const stake of stakes) {
    cumulative += Number(stake.amount);
    if (roll <= cumulative) {
      return stake.user_id;
    }
  }
  return stakes[stakes.length - 1]?.user_id;
}
