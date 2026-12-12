function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer>
      <p>&copy; 2026 Nadprzestrzeń Filmowa. Wszelkie prawa zastrzeżone.</p>
      <button
        id="scrollToTopBtn"
        aria-label="Powrót na górę strony"
        onClick={scrollToTop}
      >
        ↑ Powrót na górę
      </button>
    </footer>
  );
}

export default Footer;