import './style.css';
import { katalogFilmow, postacieSF, nadchodzacePremiery } from './data/dane';

function App() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
      <header style={{ justifyContent: 'center', marginBottom: '2rem', borderRadius: '10px' }}>
        <div className="logo">
          <h1>NADPRZESTRZEŃ FILMOWA // REACT</h1>
        </div>
      </header>

      <main>
        <h2>Środowisko React + Vite uruchomione poprawnie</h2>
        <p style={{ color: 'var(--muted-text)', marginBottom: '2rem' }}>
          Załadowano dane z bazy: <strong>{katalogFilmow.length}</strong> filmów,{' '}
          <strong>{postacieSF.length}</strong> postaci oraz{' '}
          <strong>{nadchodzacePremiery.length}</strong> nadchodzących premier.
        </p>

        {/* Test wczytywania grafik i stylów z poprzedniego projektu */}
        <div className="hero-quote-container">
          <div className="hero-quote-text">
            <blockquote>„Widziałem rzeczy, którym wy, ludzie, nie uwierzylibyście...”</blockquote>
            <cite>— Blade Runner (1982) | Test zasobów z folderu public/zdjecia/</cite>
          </div>
          <div className="hero-quote-img-wrap">
            <img src="zdjecia/blade_runner_quote.jpg" alt="Blade Runner w deszczu" />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;