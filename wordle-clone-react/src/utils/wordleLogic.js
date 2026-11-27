export const WORD_LIST = [
  'REACT', 'STATE', 'HOOKS', 'PROPS', 'BUILD',
  'CLOUD', 'DEBUG', 'ARRAY', 'LOGIC', 'PIXEL',
  'FRAME', 'STYLE', 'SCOPE', 'EVENT', 'INDEX'
];

export const getRandomWord = () => {
  return WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
};

/**
 * Evaluates a 5-letter guess against the solutionWord.
 * Uses a two-pass algorithm to handle duplicate letters accurately.
 * Returns an array of status strings: 'correct' | 'present' | 'absent'
 */
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const solutionChars = solution.split('');
  const guessChars = guess.split('');
  const usedSolutionIndices = Array(5).fill(false);

  // Pass 1: Check for exact matches (Green)
  for (let i = 0; i < 5; i++) {
    if (guessChars[i] === solutionChars[i]) {
      result[i] = 'correct';
      usedSolutionIndices[i] = true;
    }
  }

  // Pass 2: Check for misplaced letters (Yellow)
  for (let i = 0; i < 5; i++) {
    if (result[i] === 'correct') continue;

    const foundIndex = solutionChars.findIndex(
      (char, idx) => char === guessChars[i] && !usedSolutionIndices[idx]
    );

    if (foundIndex !== -1) {
      result[i] = 'present';
      usedSolutionIndices[foundIndex] = true;
    }
  }

  return result;
}

/**
 * Computes the best status for every guessed letter to color the on-screen keyboard.
 * Priority: correct (green) > present (yellow) > absent (gray)
 */
export function getKeyboardStatuses(pastGuesses, solution) {
  const keyStatuses = {};
  const priority = { correct: 3, present: 2, absent: 1 };

  pastGuesses.forEach((guess) => {
    const evaluation = evaluateGuess(guess, solution);
    guess.split('').forEach((letter, idx) => {
      const currentStatus = evaluation[idx];
      const existingStatus = keyStatuses[letter];

      if (!existingStatus || priority[currentStatus] > priority[existingStatus]) {
        keyStatuses[letter] = currentStatus;
      }
    });
  });

  return keyStatuses;
}
