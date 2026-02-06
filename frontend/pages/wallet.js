import Layout from '@/components/Layout';

export default function Wallet() {
  return (
    <Layout title="Кошелек SOL">
      <div className="grid two">
        <section className="panel">
          <h3>Привязка кошелька</h3>
          <p className="muted">Поддерживаются Phantom, Solflare и другие Solana-кошельки.</p>
          <div className="panel" style={{ background: 'rgba(124, 92, 255, 0.15)' }}>
            <p className="muted">Статус</p>
            <strong>Кошелек не привязан</strong>
          </div>
          <button className="secondary-button" type="button" style={{ marginTop: '16px' }}>
            Подключить кошелек
          </button>
        </section>
        <section className="panel">
          <h3>Пополнение / вывод</h3>
          <div className="grid">
            <div className="panel" style={{ background: 'rgba(50, 216, 194, 0.1)' }}>
              <h4>Пополнить</h4>
              <p className="muted">Скоро появится. Сервер проверяет входящие транзакции.</p>
              <button className="primary-button" type="button">Открыть</button>
            </div>
            <div className="panel" style={{ background: 'rgba(255, 90, 122, 0.1)' }}>
              <h4>Вывести</h4>
              <p className="muted">Скоро появится. Выводы проходят серверные проверки.</p>
              <button className="secondary-button" type="button">Открыть</button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
