import { useState } from 'react';

function Header({ lightTheme, onToggleTheme, watchlistCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header>
      <div className="logo">
        <h1>NADPRZESTRZEŃ FILMOWA</h1>
      </div>

      <nav>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#katalog" onClick={handleLinkClick}>Katalog</a></li>
          <li><a href="#postacie" onClick={handleLinkClick}>Postacie</a></li>
          <li><a href="#premiery" onClick={handleLinkClick}>Premiery</a></li>
          <li><a href="#faq" onClick={handleLinkClick}>FAQ</a></li>
          <li><a href="#kontakt" onClick={handleLinkClick}>Kontakt</a></li>
        </ul>
      </nav>

      <div className="header-actions">
        <span
          className="watchlist-badge"
          title="Liczba filmów na liście Chcę obejrzeć"
        >
          🎬 <span className="watchlist-label">Do obejrzenia:</span> {watchlistCount}
        </span>

        <button
          type="button"
          id="theme-toggle"
          aria-label="Zmień motyw"
          onClick={onToggleTheme}
        >
          {lightTheme ? '☀️' : '🌘'}
        </button>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Otwórz menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}

export default Header;