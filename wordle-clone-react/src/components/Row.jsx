import React from 'react';
import Tile from './Tile';
import { evaluateGuess } from '../utils/wordleLogic';

export default function Row({ guess = '', isSubmitted = false, solutionWord = '' }) {
  const letters = guess.padEnd(5, ' ').split('');
  const statuses = isSubmitted ? evaluateGuess(guess, solutionWord) : Array(5).fill('');

  return (
    <div className="board-row">
      {letters.map((char, index) => (
        <Tile
          key={index}
          letter={char.trim()}
          status={statuses[index]}
        />
      ))}
    </div>
  );
}
