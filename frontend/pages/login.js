import Layout from '@/components/Layout';

export default function Login() {
  return (
    <Layout title="Вход в аккаунт">
      <div className="grid two">
        <section className="panel">
          <h3>С возвращением</h3>
          <p className="muted">Введите email и пароль для доступа к игре.</p>
          <form className="form">
            <input className="input" type="email" placeholder="Email" />
            <input className="input" type="password" placeholder="Пароль" />
            <button className="primary-button" type="button">Войти</button>
          </form>
        </section>
        <section className="panel">
          <h3>Безопасность</h3>
          <p className="muted">
            Все проверки и расчёты выполняются на сервере. Баланс нельзя изменить с клиента.
          </p>
          <div className="grid">
            <div className="panel" style={{ background: 'rgba(124, 92, 255, 0.15)' }}>
              <p className="muted">JWT + роль пользователя</p>
              <strong>Полная защита сессий</strong>
            </div>
            <div className="panel" style={{ background: 'rgba(50, 216, 194, 0.1)' }}>
              <p className="muted">Анти-дублирование транзакций</p>
              <strong>Solana мониторинг</strong>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
