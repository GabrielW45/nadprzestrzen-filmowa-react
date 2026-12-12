function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Eksploruj Przyszłość Już Teraz</h2>
        <p>
          Witaj w bazie filmów Science-Fiction. Odkryj futurystyczne wizje,
          ikoniczne postacie i najnowsze produkcje.
        </p>

        <div className="hero-quote-container" id="hero-quote">
          <div className="hero-quote-text">
            <blockquote>
              „Widziałem rzeczy, którym wy, ludzie, nie uwierzylibyście...”
            </blockquote>
            <cite>— Blade Runner (1982)</cite>
          </div>
          <div className="hero-quote-img-wrap">
            <img src="zdjecia/blade_runner_quote.jpg" alt="Blade Runner w deszczu" />
          </div>
        </div>

        <div className="hero-buttons">
          <a href="#katalog" className="btn">Rozpocznij Eksplorację</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;