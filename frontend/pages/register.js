import Layout from '@/components/Layout';

export default function Register() {
  return (
    <Layout title="Регистрация">
      <div className="grid two">
        <section className="panel">
          <h3>Создать аккаунт</h3>
          <p className="muted">После регистрации мы отправим код подтверждения на email.</p>
          <form className="form">
            <input className="input" type="email" placeholder="Email" />
            <input className="input" type="password" placeholder="Пароль" />
            <input className="input" type="password" placeholder="Повторите пароль" />
            <button className="primary-button" type="button">Создать аккаунт</button>
          </form>
        </section>
        <section className="panel">
          <h3>Подтверждение email</h3>
          <p className="muted">Введите код из письма для завершения регистрации.</p>
          <form className="form">
            <input className="input" type="text" placeholder="Код подтверждения" />
            <button className="secondary-button" type="button">Подтвердить</button>
          </form>
          <div className="panel" style={{ marginTop: '16px', background: 'rgba(255, 90, 122, 0.12)' }}>
            <strong className="warning">Регистрация завершается только после ввода кода.</strong>
          </div>
        </section>
      </div>
    </Layout>
  );
}
