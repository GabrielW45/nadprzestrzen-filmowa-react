import { useState, useEffect } from 'react';
import './style.css';
import Header from './components/Header';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import CharactersSection from './components/CharactersSection';
import PremieresSection from './components/PremieresSection';
import FaqSection from './components/FaqSection';
import MovieModal from './components/MovieModal';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';
import {
  katalogFilmow as domyslnyKatalog,
  postacieSF,
  nadchodzacePremiery,
} from './data/dane';

function App() {
  const [lightTheme, setLightTheme] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem('katalogFilmow');
    return saved ? JSON.parse(saved) : domyslnyKatalog;
  });

  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    if (lightTheme) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [lightTheme]);

  useEffect(() => {
    localStorage.setItem('katalogFilmow', JSON.stringify(movies));
  }, [movies]);

  const handleAddMovie = (newMovieData) => {
    setMovies((prev) => [
      ...prev,
      {
        id: prev.length > 0 ? Math.max(...prev.map((m) => m.id)) + 1 : 1,
        ...newMovieData,
      },
    ]);
  };

  const handleToggleWatchlist = (movieId) => {
    setWatchlist((prev) =>
      prev.includes(movieId)
        ? prev.filter((id) => id !== movieId)
        : [...prev, movieId]
    );
  };

  return (
    <>
      <Header
        lightTheme={lightTheme}
        onToggleTheme={() => setLightTheme((prev) => !prev)}
        watchlistCount={watchlist.length}
      />

      <main>
        <Hero />
        <CatalogSection
          movies={movies}
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
        />
        <CharactersSection characters={postacieSF} />
        <PremieresSection premieres={nadchodzacePremiery} />
        <FaqSection onOpenModal={() => setIsModalOpen(true)} />
        <NewsletterSection />
      </main>

      <MovieModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddMovie={handleAddMovie}
      />

      <Footer />
    </>
  );
}

export default App;