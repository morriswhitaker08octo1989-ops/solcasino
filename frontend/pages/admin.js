import Layout from '@/components/Layout';

const users = [
  {
    id: 'USR-1234',
    email: 'neo@sol-game.online',
    wallet: '4gq...h29',
    balance: '2.4 SOL',
    totalBet: '8.2 SOL',
    totalWithdraw: '1.1 SOL',
    status: 'active'
  },
  {
    id: 'USR-1235',
    email: 'lina@sol-game.online',
    wallet: '9qa...s44',
    balance: '0.9 SOL',
    totalBet: '3.5 SOL',
    totalWithdraw: '0.0 SOL',
    status: 'blocked'
  }
];

const rounds = [
  { id: 'RD-1041', bank: '0.48 SOL', fee: '0.024 SOL', winner: 'USR-1234', time: '02.02 18:12' },
  { id: 'RD-1040', bank: '0.30 SOL', fee: '0.015 SOL', winner: 'USR-8921', time: '02.02 18:05' }
];

export default function Admin() {
  return (
    <Layout title="Админ-панель">
      <div className="grid two">
        <section className="panel">
          <h3>Пользователи</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Email</th>
                <th>ID</th>
                <th>Кошелек</th>
                <th>Баланс</th>
                <th>Статус</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.email}</td>
                  <td>{user.id}</td>
                  <td>{user.wallet}</td>
                  <td>{user.balance}</td>
                  <td><span className="tag">{user.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="split" style={{ marginTop: '16px' }}>
            <button className="secondary-button" type="button">Начислить баланс</button>
            <button className="secondary-button" type="button">Списать баланс</button>
          </div>
        </section>
        <section className="panel">
          <h3>Финансы проекта</h3>
          <div className="grid">
            <div className="panel" style={{ background: 'rgba(124, 92, 255, 0.15)' }}>
              <p className="muted">Всего комиссии</p>
              <strong>12.3 SOL</strong>
            </div>
            <div className="panel" style={{ background: 'rgba(50, 216, 194, 0.1)' }}>
              <p className="muted">Доход за неделю</p>
              <strong>3.1 SOL</strong>
            </div>
            <div className="panel" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
              <p className="muted">Баланс проекта</p>
              <strong>18.7 SOL</strong>
            </div>
          </div>
        </section>
      </div>
      <div className="grid two" style={{ marginTop: '24px' }}>
        <section className="panel">
          <h3>История раундов</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Раунд</th>
                <th>Банк</th>
                <th>Комиссия</th>
                <th>Победитель</th>
                <th>Время</th>
              </tr>
            </thead>
            <tbody>
              {rounds.map((round) => (
                <tr key={round.id}>
                  <td>{round.id}</td>
                  <td>{round.bank}</td>
                  <td>{round.fee}</td>
                  <td>{round.winner}</td>
                  <td>{round.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="panel">
          <h3>Логи администратора</h3>
          <div className="panel" style={{ background: 'rgba(255, 255, 255, 0.04)' }}>
            <p className="muted">12:44 • admin@sol-game.online • начислил 0.4 SOL (реферальный бонус)</p>
            <p className="muted">12:30 • admin@sol-game.online • заблокировал USR-1235</p>
            <p className="muted">11:58 • admin@sol-game.online • списал 0.1 SOL (chargeback)</p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
