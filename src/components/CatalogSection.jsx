import { useState } from 'react';
import MovieCard from './MovieCard';

const CATEGORIES = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'cyberpunk', label: 'Cyberpunk' },
  { id: 'space-opera', label: 'Space Opera' },
  { id: 'hard-scifi', label: 'Hard Sci-Fi' },
  { id: 'first-contact', label: 'First Contact' },
];

function CatalogSection({ movies, watchlist = [], onToggleWatchlist }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMovies = movies.filter((movie) => {
    const matchesCategory =
      selectedCategory === 'all' || movie.kategoria === selectedCategory;
    const matchesSearch = movie.tytul
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="katalog" className="catalog-section">
      <h2>Katalog Filmów SF</h2>

      <div className="filter-container">
        <input
          type="text"
          id="search-input"
          placeholder="Szukaj filmu po tytule..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="filter-buttons">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      {filteredMovies.length > 0 ? (
        <div className="movies-grid" id="catalog-grid">
          {filteredMovies.map((film) => (
            <MovieCard
              key={film.id}
              title={film.tytul}
              year={film.rok}
              badge={film.kategoria}
              rating={film.ocena}
              description={film.opis}
              image={film.zdjecie}
              isWatchlisted={watchlist.includes(film.id)}
              onToggleWatchlist={
                onToggleWatchlist ? () => onToggleWatchlist(film.id) : undefined
              }
            />
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--muted-text)' }}>
          Nie znaleziono filmów spełniających podane kryteria.
        </p>
      )}
    </section>
  );
}

export default CatalogSection;