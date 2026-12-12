import { useState, useEffect } from 'react';
import './style.css';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieCard from './components/MovieCard';
import Footer from './components/Footer';
import { katalogFilmow } from './data/dane';

function App() {
  const [lightTheme, setLightTheme] = useState(false);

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

        <section id="katalog" className="catalog-section">
          <h2>Katalog Filmów SF (Podgląd komponentu MovieCard)</h2>
          <div className="movies-grid">
            {katalogFilmow.slice(0, 3).map((film) => (
              <MovieCard
                key={film.id}
                title={film.tytul}
                year={film.rok}
                badge={film.kategoria}
                rating={film.ocena}
                description={film.opis}
                image={film.zdjecie}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;