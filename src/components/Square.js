import React from 'react';
import './Square.css';

/**
 * Square Component
 *
 * Represents a single cell on the Tic-Tac-Toe grid.
 *
 * Props:
 *   - value      : 'X' | 'O' | null — the current mark in this square.
 *   - onClick    : function       — handler for when the square is clicked.
 *   - isWinning  : boolean        — whether this square is part of the winning line.
 */
function Square({ value, onClick, isWinning }) {
  // Determine extra CSS classes
  const valueClass = value ? `square--${value.toLowerCase()}` : '';
  const winningClass = isWinning ? 'square--winning' : '';

  return (
    <button
      className={`square ${valueClass} ${winningClass}`}
      onClick={onClick}
      aria-label={value ? `Square marked ${value}` : 'Empty square'}
    >
      {value}
    </button>
  );
}

export default React.memo(Square);
