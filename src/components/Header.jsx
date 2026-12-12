import { useState } from 'react';

function Header({ lightTheme, onToggleTheme }) {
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
        <button
          className="menu-toggle"
          aria-label="Otwórz menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#katalog" onClick={handleLinkClick}>Katalog</a></li>
          <li><a href="#postacie" onClick={handleLinkClick}>Postacie</a></li>
          <li><a href="#premiery" onClick={handleLinkClick}>Premiery</a></li>
          <li><a href="#faq" onClick={handleLinkClick}>FAQ</a></li>
          <li><a href="#kontakt" onClick={handleLinkClick}>Kontakt</a></li>
        </ul>
      </nav>

      <button
        id="theme-toggle"
        aria-label="Zmień motyw"
        onClick={onToggleTheme}
      >
        {lightTheme ? '☀️' : '🌘'}
      </button>
    </header>
  );
}

export default Header;