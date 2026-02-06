CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  solana_wallet TEXT,
  balance NUMERIC(18, 8) DEFAULT 0,
  total_bet NUMERIC(18, 8) DEFAULT 0,
  total_withdraw NUMERIC(18, 8) DEFAULT 0,
  status TEXT DEFAULT 'pending',
  role TEXT DEFAULT 'user',
  verification_code TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rounds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  status TEXT DEFAULT 'waiting',
  total_bank NUMERIC(18, 8) DEFAULT 0,
  fee_amount NUMERIC(18, 8) DEFAULT 0,
  winner_user_id UUID,
  started_at TIMESTAMP,
  ends_at TIMESTAMP,
  ended_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stakes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  round_id UUID REFERENCES rounds(id),
  user_id UUID REFERENCES users(id),
  amount NUMERIC(18, 8) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  type TEXT NOT NULL,
  amount NUMERIC(18, 8) NOT NULL,
  status TEXT NOT NULL,
  tx_hash TEXT UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES users(id),
  user_id UUID REFERENCES users(id),
  action TEXT NOT NULL,
  reason TEXT,
  amount NUMERIC(18, 8),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION handle_place_stake(p_user UUID, p_amount NUMERIC)
RETURNS UUID AS $$
DECLARE
  current_round UUID;
  user_balance NUMERIC;
BEGIN
  SELECT balance INTO user_balance FROM users WHERE id = p_user FOR UPDATE;
  IF user_balance < p_amount THEN
    RAISE EXCEPTION 'Insufficient balance';
  END IF;

  SELECT id INTO current_round FROM rounds WHERE status IN ('waiting', 'running')
  ORDER BY created_at DESC LIMIT 1;

  IF current_round IS NULL THEN
    INSERT INTO rounds (status, started_at, ends_at)
    VALUES ('waiting', NOW(), NOW() + INTERVAL '15 seconds')
    RETURNING id INTO current_round;
  END IF;

  INSERT INTO stakes (round_id, user_id, amount) VALUES (current_round, p_user, p_amount);
  UPDATE users SET balance = balance - p_amount, total_bet = total_bet + p_amount WHERE id = p_user;
  UPDATE rounds SET total_bank = total_bank + p_amount WHERE id = current_round;

  RETURN current_round;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION handle_admin_balance_adjustment(
  p_admin UUID,
  p_user UUID,
  p_amount NUMERIC,
  p_reason TEXT
)
RETURNS VOID AS $$
DECLARE
  user_balance NUMERIC;
BEGIN
  SELECT balance INTO user_balance FROM users WHERE id = p_user FOR UPDATE;
  IF user_balance + p_amount < 0 THEN
    RAISE EXCEPTION 'Balance cannot be negative';
  END IF;
  UPDATE users SET balance = balance + p_amount WHERE id = p_user;
  INSERT INTO admin_logs (admin_id, user_id, action, reason, amount)
  VALUES (p_admin, p_user, 'balance_adjustment', p_reason, p_amount);
END;
$$ LANGUAGE plpgsql;
