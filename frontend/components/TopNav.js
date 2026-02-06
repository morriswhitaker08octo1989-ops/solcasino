import Link from 'next/link';

const links = [
  { href: '/game', label: 'Игра' },
  { href: '/wallet', label: 'Кошелек' },
  { href: '/profile', label: 'Профиль' },
  { href: '/admin', label: 'Админ' }
];

export default function TopNav() {
  return (
    <nav className="top-nav">
      <div className="logo">SOLS</div>
      <div className="nav-links">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="nav-link">
            {link.label}
          </Link>
        ))}
      </div>
      <div className="auth-links">
        <Link href="/login" className="ghost-button">Войти</Link>
        <Link href="/register" className="primary-button">Регистрация</Link>
      </div>
    </nav>
  );
}
