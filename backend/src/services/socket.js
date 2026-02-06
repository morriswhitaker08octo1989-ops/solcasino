import { query } from '../db.js';

export function registerSocketHandlers(io) {
  io.on('connection', (socket) => {
    socket.on('joinRound', async (roundId) => {
      socket.join(`round:${roundId}`);
    });

    socket.on('placeStake', async ({ userId, amount }) => {
      await query('SELECT handle_place_stake($1, $2)', [userId, amount]);
      socket.emit('stakeAccepted');
    });
  });
}
