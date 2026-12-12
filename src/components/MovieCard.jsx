function MovieCard({
  title,
  year,
  badge,
  rating,
  description,
  image,
  isWatchlisted = false,
  onToggleWatchlist,
}) {
  return (
    <article className="movie-card">
      <div className="movie-poster-wrap">
        <img src={image || 'zdjecia/default.jpg'} alt={title} />
      </div>

      <div className="movie-info">
        {badge && <span className="tag">{badge}</span>}
        <h3>
          {title}{' '}
          {year && (
            <span style={{ color: 'var(--muted-text)', fontWeight: 'normal', fontSize: '0.9rem' }}>
              ({year})
            </span>
          )}
        </h3>

        {rating && (
          <p style={{ color: 'var(--gold-color)', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
            {rating}
          </p>
        )}

        <p style={{ fontSize: '0.85rem', color: 'var(--muted-text)' }}>
          {description}
        </p>

        {onToggleWatchlist && (
          <button
            type="button"
            className="btn btn-small"
            onClick={onToggleWatchlist}
            style={{
              backgroundColor: isWatchlisted ? 'var(--gold-color)' : 'var(--accent-color)',
            }}
          >
            {isWatchlisted ? '✓ Na liście do obejrzenia' : '+ Chcę obejrzeć'}
          </button>
        )}
      </div>
    </article>
  );
}

export default MovieCard;