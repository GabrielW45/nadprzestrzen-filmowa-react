import MovieCard from './MovieCard';

function CharactersSection({ characters }) {
  return (
    <section id="postacie" className="characters-section">
      <h2>Kultowe Postacie SF</h2>
      <p>Bohaterowie i ikony, którzy zdefiniowali kino science-fiction</p>

      <div className="movies-grid" id="characters-grid">
        {characters.map((postac) => (
          <MovieCard
            key={postac.id}
            title={postac.imie}
            badge={postac.zrodlo}
            description={postac.opis}
            image={postac.zdjecie}
          />
        ))}
      </div>
    </section>
  );
}

export default CharactersSection;