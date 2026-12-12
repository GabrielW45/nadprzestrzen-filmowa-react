import { useState } from 'react';

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'Czym różni się Hard Sci-Fi od Space Opery?',
    answer:
      'Hard Sci-Fi skupia się na ścisłym trzymaniu się praw fizyki i nauki, podczas gdy Space Opera stawia na rozmach, przygodę i kosmiczne konflikty bez głębokiej analizy naukowej.',
    hasModalButton: false,
  },
  {
    id: 2,
    question: 'Skąd pochodzą oceny filmów prezentowane w bazie?',
    answer:
      'Wszystkie oceny oraz opisy filmów są wiernie odwzorowane na podstawie danych z najpopularniejszego polskiego serwisu filmowego – Filmweb.',
    hasModalButton: false,
  },
  {
    id: 3,
    question: 'Czy w przyszłości pojawią się recenzje seriali Sci-Fi?',
    answer:
      'Tak! Planujemy rozbudowę archiwum o kultowe seriale cyberpunkowe i kosmiczne (takie jak The Expanse czy Cyberpunk: Edgerunners).',
    hasModalButton: false,
  },
  {
    id: 4,
    question: 'Jak zgłosić film do bazy Nadprzestrzeni?',
    answer:
      'Możesz dodać własną propozycję klasyki gatunku bezpośrednio do naszego systemu archiwum, korzystając z poniższego przycisku:',
    hasModalButton: true,
  },
];

function FaqSection({ onOpenModal }) {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="faq-section">
      <h2>Często Zadawane Pytania (FAQ)</h2>

      {FAQ_ITEMS.map((item) => {
        const isActive = openId === item.id;
        return (
          <div
            key={item.id}
            className={`faq-item ${isActive ? 'active' : ''}`}
          >
            <button
              type="button"
              className="faq-question"
              onClick={() => toggleItem(item.id)}
            >
              <span>{item.question}</span>
              <span>{isActive ? '−' : '+'}</span>
            </button>

            <div className="faq-answer">
              <p>{item.answer}</p>
              {item.hasModalButton && (
                <button
                  type="button"
                  id="openModalBtn"
                  className="btn btn-small"
                  onClick={onOpenModal}
                >
                  Otwórz formularz zgłoszeniowy
                </button>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default FaqSection;