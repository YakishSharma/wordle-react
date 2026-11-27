import React from 'react';

export default function GameOverModal({ gameStatus, solutionWord, attempts, onReset }) {
  if (gameStatus === 'IN_PROGRESS') return null;

  const isWon = gameStatus === 'WON';

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>{isWon ? 'Congratulations!' : 'Game Over'}</h2>
        <p>
          {isWon
            ? `You solved the word in ${attempts} ${attempts === 1 ? 'try' : 'tries'}!`
            : 'You ran out of attempts.'}
        </p>
        <div className="solution-reveal">
          Hidden Word: <strong>{solutionWord}</strong>
        </div>
        <button type="button" className="reset-btn" onClick={onReset}>
          Play Again
        </button>
      </div>
    </div>
  );
}
