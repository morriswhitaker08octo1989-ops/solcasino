import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import authRoutes from './routes/auth.js';
import gameRoutes from './routes/game.js';
import walletRoutes from './routes/wallet.js';
import adminRoutes from './routes/admin.js';
import { authenticate } from './middleware/auth.js';
import { registerSocketHandlers } from './services/socket.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || '*'
  }
});

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'solcasino-backend' });
});

app.use('/api/auth', authRoutes);
app.use('/api/game', authenticate, gameRoutes);
app.use('/api/wallet', authenticate, walletRoutes);
app.use('/api/admin', authenticate, adminRoutes);

registerSocketHandlers(io);

const port = process.env.PORT || 4000;
server.listen(port, () => {
  console.log(`Backend listening on :${port}`);
});
