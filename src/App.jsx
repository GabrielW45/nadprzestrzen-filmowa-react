import { useState, useEffect } from 'react';
import './style.css';
import Header from './components/Header';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import CharactersSection from './components/CharactersSection';
import Footer from './components/Footer';
import { katalogFilmow as domyslnyKatalog, postacieSF } from './data/dane';

function App() {
  const [lightTheme, setLightTheme] = useState(false);
  const [movies] = useState(() => {
    const saved = localStorage.getItem('katalogFilmow');
    return saved ? JSON.parse(saved) : domyslnyKatalog;
  });

  useEffect(() => {
    if (lightTheme) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [lightTheme]);

  return (
    <>
      <Header
        lightTheme={lightTheme}
        onToggleTheme={() => setLightTheme((prev) => !prev)}
      />

      <main>
        <Hero />
        <CatalogSection movies={movies} />
        <CharactersSection characters={postacieSF} />
      </main>

      <Footer />
    </>
  );
}

export default App;