import TopNav from './TopNav';

export default function Layout({ title, children }) {
  return (
    <div className="app">
      <TopNav />
      <main className="main">
        <header className="page-header">
          <div>
            <p className="eyebrow">sol-game.online</p>
            <h1>{title}</h1>
          </div>
          <div className="status-chip">Live • SOLS Roulette</div>
        </header>
        {children}
      </main>
    </div>
  );
}
