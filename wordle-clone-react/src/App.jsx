import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import Keyboard from './components/Keyboard';
import GameOverModal from './components/GameOverModal';
import { getRandomWord, getKeyboardStatuses } from './utils/wordleLogic';
import './App.css';

export default function App() {
  const [solutionWord, setSolutionWord] = useState(() => getRandomWord());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [message, setMessage] = useState('');

  const showToast = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 2000);
  };

  const handleInput = useCallback(
    (key) => {
      if (gameStatus !== 'IN_PROGRESS') return;

      if (key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (key === 'ENTER') {
        if (currentGuess.length !== 5) {
          showToast('Not enough letters');
          return;
        }

        const updatedGuesses = [...pastGuesses, currentGuess];
        setPastGuesses(updatedGuesses);
        setCurrentGuess('');

        if (currentGuess === solutionWord) {
          setGameStatus('WON');
        } else if (updatedGuesses.length >= 6) {
          setGameStatus('LOST');
        }
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess, gameStatus, pastGuesses, solutionWord]
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const key = event.key.toUpperCase();
      if (key === 'ENTER' || key === 'BACKSPACE' || /^[A-Z]$/.test(key)) {
        event.preventDefault();
        handleInput(key);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleInput]);

  const resetGame = () => {
    setSolutionWord(getRandomWord());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
  };

  const keyStatuses = getKeyboardStatuses(pastGuesses, solutionWord);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>WORDLE</h1>
      </header>

      {message && <div className="toast-message">{message}</div>}

      <main className="game-main">
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={solutionWord}
        />

        <Keyboard
          onKeyPress={handleInput}
          keyStatuses={keyStatuses}
          disabled={gameStatus !== 'IN_PROGRESS'}
        />
      </main>

      <GameOverModal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        attempts={pastGuesses.length}
        onReset={resetGame}
      />
    </div>
  );
}
