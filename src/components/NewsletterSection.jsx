import { useState } from 'react';

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setFeedback('Sukces! Twój adres e-mail został zapisany do bazy Nadprzestrzeni.');
    setEmail('');

    setTimeout(() => {
      setFeedback('');
    }, 4000);
  };

  return (
    <section id="kontakt" className="contact-section">
      <h2>Dołącz do Nadprzestrzeni</h2>
      <form id="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          id="email-input"
          placeholder="Wpisz swój adres e-mail..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="btn">Subskrybuj</button>
      </form>
      {feedback && (
        <p id="form-message" style={{ marginTop: '1rem', color: 'var(--accent-color)' }}>
          {feedback}
        </p>
      )}
    </section>
  );
}

export default NewsletterSection;