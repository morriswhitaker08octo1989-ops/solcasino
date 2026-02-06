import Layout from '@/components/Layout';

const players = [
  { name: 'User#104', stake: '0.10 SOL', chance: '22%' },
  { name: 'User#551', stake: '0.20 SOL', chance: '44%' },
  { name: 'User#889', stake: '0.15 SOL', chance: '34%' }
];

export default function Game() {
  return (
    <Layout title="SOLS • Рулетка">
      <div className="grid two">
        <section className="panel">
          <h3>Текущий раунд</h3>
          <div className="ring" aria-label="Roulette animation" />
          <div className="grid" style={{ marginTop: '24px' }}>
            <div className="panel" style={{ background: 'rgba(124, 92, 255, 0.15)' }}>
              <p className="muted">Банк раунда</p>
              <strong>0.45 SOL</strong>
            </div>
            <div className="panel" style={{ background: 'rgba(50, 216, 194, 0.1)' }}>
              <p className="muted">Комиссия проекта</p>
              <strong>5%</strong>
            </div>
          </div>
          <button className="primary-button" type="button" style={{ marginTop: '16px' }}>
            Сделать ставку
          </button>
        </section>
        <section className="panel">
          <h3>Игроки раунда</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Игрок</th>
                <th>Ставка</th>
                <th>Шанс</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr key={player.name}>
                  <td>{player.name}</td>
                  <td>{player.stake}</td>
                  <td className="highlight">{player.chance}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="panel" style={{ marginTop: '16px', background: 'rgba(255, 255, 255, 0.04)' }}>
            <p className="muted">Запуск через 15 секунд после второй ставки.</p>
            <strong>Таймер: 00:12</strong>
          </div>
        </section>
      </div>
    </Layout>
  );
}
