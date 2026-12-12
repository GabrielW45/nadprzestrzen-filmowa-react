# Nadprzestrzeń Filmowa - Archiwum Kinowej Przyszłości

Interaktywna strona internetowa poświęcona filmom, postaciom oraz premierom z gatunku Science-Fiction, przepisana na **React** z wykorzystaniem **Vite** jako rozwinięcie wcześniejszego projektu. Serwis pełni rolę archiwum kinowego z podziałem na kategorie, wyszukiwarką, listą filmów do obejrzenia oraz systemem zgłaszania własnych produkcji.

## Linki do projektu

- **Repozytorium GitHub:** [https://github.com/GabrielW45/nadprzestrzen-filmowa-react](https://github.com/GabrielW45/nadprzestrzen-filmowa-react)
- **Opublikowana strona na GitHub Pages:** [https://gabrielw45.github.io/nadprzestrzen-filmowa-react/](https://gabrielw45.github.io/nadprzestrzen-filmowa-react/)

## Wykorzystane technologie

- **React & JSX** – architektura oparta na komponentach, przekazywanie danych przez `props` oraz zarządzanie stanem (`useState`, `useEffect`)
- **Vite** – szybkie środowisko deweloperskie i budowanie wersji produkcyjnej
- **JavaScript (ES6+)** – logika aplikacji, dynamiczne filtrowanie, obsługa `localStorage` i walidacja formularzy
- **HTML5 & CSS3** – semantyczna struktura, Flexbox, CSS Grid, zmienne CSS, responsywność oraz jasny i ciemny motyw
- **Node.js & npm** – zarządzanie zależnościami i skryptami projektu
- **Git & GitHub** – wersjonowanie kodu i publiczne repozytorium
- **GitHub Actions & GitHub Pages** – automatyczne budowanie i publikowanie aplikacji przy każdym `push` na główną gałąź

## Główne funkcje

- Przeglądanie katalogu filmów SF z podziałem na podgatunki (*Cyberpunk*, *Space Opera*, *Hard Sci-Fi*, *First Contact*).
- Interaktywna wyszukiwarka filmów po tytule w czasie rzeczywistym.
- Nowa lista ulubionych filmów **„Chcę obejrzeć”** (`useState`) z licznikiem w nagłówku.
- Przełącznik motywu (ciemny/jasny) z pełnym dostosowaniem kontrastu i elementów interfejsu oraz responsywne menu mobilne.
- Sekcja kultowych postaci SF oraz nadchodzących premier kinowych.
- Interaktywny modal umożliwiający użytkownikowi zgłoszenie własnego filmu z walidacją 4-cyfrowego roku produkcji.
- Trwałość danych katalogu dzięki wykorzystaniu pamięci przeglądarki (`localStorage`).
- Rozwijane sekcje typu FAQ oraz formularz newslettera.

## Uruchomienie projektu lokalnie

Wymagany zainstalowany **Node.js** (oraz **npm**).

1. Sklonuj repozytorium:
   ```bash
   git clone https://github.com/GabrielW45/nadprzestrzen-filmowa-react.git
   ```
2. Przejdź do katalogu projektu i zainstaluj zależności:
   ```bash
   cd nadprzestrzen-filmowa-react
   npm install
   ```
3. Uruchom aplikację w trybie deweloperskim:
   ```bash
   npm run dev
   ```
4. Zbuduj wersję produkcyjną (opcjonalnie):
   ```bash
   npm run build
   ```