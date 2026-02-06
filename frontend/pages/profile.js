import Layout from '@/components/Layout';

const history = [
  { id: 'RD-1041', result: '+0.32 SOL', bank: '0.48 SOL', date: '02.02.2024' },
  { id: 'RD-1040', result: '-0.10 SOL', bank: '0.30 SOL', date: '02.02.2024' },
  { id: 'RD-1039', result: '+0.22 SOL', bank: '0.44 SOL', date: '01.02.2024' }
];

export default function Profile() {
  return (
    <Layout title="Профиль пользователя">
      <div className="grid three">
        <section className="panel">
          <p className="muted">Текущий баланс</p>
          <h2>1.42 SOL</h2>
        </section>
        <section className="panel">
          <p className="muted">Всего поставлено</p>
          <h2>12.8 SOL</h2>
        </section>
        <section className="panel">
          <p className="muted">Всего выведено</p>
          <h2>4.3 SOL</h2>
        </section>
      </div>
      <div className="panel" style={{ marginTop: '24px' }}>
        <h3>История игр</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Раунд</th>
              <th>Результат</th>
              <th>Банк</th>
              <th>Дата</th>
            </tr>
          </thead>
          <tbody>
            {history.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.result}</td>
                <td>{row.bank}</td>
                <td>{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
