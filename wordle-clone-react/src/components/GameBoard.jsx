import React from 'react';
import Row from './Row';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  const maxAttempts = 6;
  const rows = [];

  for (let i = 0; i < maxAttempts; i++) {
    if (i < pastGuesses.length) {
      rows.push(
        <Row
          key={i}
          guess={pastGuesses[i]}
          isSubmitted={true}
          solutionWord={solutionWord}
        />
      );
    } else if (i === pastGuesses.length) {
      rows.push(
        <Row
          key={i}
          guess={currentGuess}
          isSubmitted={false}
        />
      );
    } else {
      rows.push(<Row key={i} />);
    }
  }

  return <div className="game-board">{rows}</div>;
}
