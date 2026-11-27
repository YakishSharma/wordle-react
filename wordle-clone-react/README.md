# React Wordle Clone

A functional single-page puzzle clone of **Wordle** built with React, demonstrating component-driven architecture, centralized state management (`useState`, `useEffect`, `useCallback`), physical and virtual keyboard synchronization, and two-pass letter validation.

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL printed in your terminal (typically `http://localhost:5173`).

## Project Structure

- `src/App.jsx` – Centralized game state (`solutionWord`, `currentGuess`, `pastGuesses`, `gameStatus`) and physical keyboard event listener.
- `src/components/GameBoard.jsx` – Renders the 6x5 matrix of guess rows.
- `src/components/Row.jsx` – Renders 5 letter tiles per guess attempt.
- `src/components/Tile.jsx` – Individual letter cell with dynamic CSS status styling (`correct`, `present`, `absent`).
- `src/components/Keyboard.jsx` – Interactive QWERTY on-screen keyboard synced with letter evaluation states.
- `src/components/GameOverModal.jsx` – Win/Loss modal revealing the target word and offering a reset option.
- `src/utils/wordleLogic.js` – Word bank, two-pass guess evaluation algorithm, and keyboard status prioritization.
