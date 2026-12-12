import { useState } from 'react';

function MovieModal({ isOpen, onClose, onAddMovie }) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('cyberpunk');
  const [year, setYear] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedYear = year.trim();

    if (!trimmedTitle) {
      setIsError(true);
      setMessage('Błąd: Podaj tytuł filmu!');
      return;
    }

    if (!/^\d{4}$/.test(trimmedYear)) {
      setIsError(true);
      setMessage('Błąd: Rok produkcji musi składać się z 4 cyfr (np. 2026)!');
      return;
    }

    onAddMovie({
      tytul: trimmedTitle,
      kategoria: genre,
      rok: trimmedYear,
      ocena: 'Nowość (Zgłoszone)',
      opis: 'Film dodany przez użytkownika poprzez formularz w archiwum.',
      zdjecie: 'zdjecia/default.jpg',
    });

    setIsError(false);
    setMessage('Dziękujemy! Film został pomyślnie dodany do bazy.');
    setTitle('');
    setYear('');

    setTimeout(() => {
      setMessage('');
      onClose();
    }, 1200);
  };

  const handleOverlayClick = (e) => {
    if (e.target.id === 'movieModal') {
      setMessage('');
      onClose();
    }
  };

  return (
    <div id="movieModal" className="modal show" onClick={handleOverlayClick}>
      <div className="modal-content">
        <span
          className="close-modal"
          id="closeModalBtn"
          onClick={() => {
            setMessage('');
            onClose();
          }}
        >
          &times;
        </span>
        <h3>Zgłoś nowy film do bazy</h3>
        <p>Wpisz tytuł oraz podgatunek filmu Sci-Fi, który chcesz dodać do Nadprzestrzeni:</p>

        <form id="movieSubmissionForm" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="modal-title">Tytuł filmu:</label>
            <input
              type="text"
              id="modal-title"
              placeholder="np. Matrix"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="modal-genre">Podgatunek:</label>
            <select
              id="modal-genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            >
              <option value="cyberpunk">Cyberpunk</option>
              <option value="space-opera">Space Opera</option>
              <option value="hard-scifi">Hard Sci-Fi</option>
              <option value="first-contact">First Contact</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="modal-year">Rok produkcji:</label>
            <input
              type="text"
              id="modal-year"
              placeholder="np. 2026"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </div>

          <button type="submit" className="btn">Wyślij zgłoszenie</button>
        </form>

        {message && (
          <p
            id="modal-message"
            style={{
              marginTop: '1rem',
              color: isError ? '#ef4444' : 'var(--gold-color)',
            }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default MovieModal;