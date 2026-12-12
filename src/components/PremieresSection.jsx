import MovieCard from './MovieCard';

function PremieresSection({ premieres }) {
  return (
    <section id="premiery" className="premieres-section">
      <h2>Nadchodzące Premiery SF</h2>
      <p>Najbardziej wyczekiwane kinowe wizje przyszłości</p>

      <div className="movies-grid" id="premieres-grid">
        {premieres.map((premiera) => (
          <MovieCard
            key={premiera.id}
            title={premiera.tytul}
            badge={premiera.data}
            description={premiera.opis}
            image={premiera.zdjecie}
          />
        ))}
      </div>
    </section>
  );
}

export default PremieresSection;