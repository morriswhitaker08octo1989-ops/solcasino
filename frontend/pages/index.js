import Layout from '@/components/Layout';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout title="Sol Game Online">
      <div className="grid two">
        <section className="panel">
          <h3>Многопользовательская рулетка SOLS</h3>
          <p className="muted">
            Играйте с участниками в реальном времени. Все ставки и расчеты защищены и выполняются на сервере.
          </p>
          <div className="split">
            <Link href="/game" className="primary-button">Перейти в игру</Link>
            <Link href="/register" className="ghost-button">Создать аккаунт</Link>
          </div>
        </section>
        <section className="panel">
          <h3>Прозрачная экономика</h3>
          <ul className="muted">
            <li>Комиссия проекта 5% с каждого раунда.</li>
            <li>Серверная проверка баланса и ставок.</li>
            <li>Автоматическая обработка Solana транзакций.</li>
          </ul>
        </section>
      </div>
    </Layout>
  );
}
