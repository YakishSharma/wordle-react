import React from 'react';

export default function Tile({ letter = '', status = '' }) {
  const stateClass = status ? `tile-${status}` : letter ? 'tile-filled' : '';

  return (
    <div className={`tile ${stateClass}`}>
      {letter}
    </div>
  );
}
