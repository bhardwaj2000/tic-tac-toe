import React from 'react';
import Square from './Square';
import './Board.css';

/**
 * Board Component
 *
 * Renders the 3×3 Tic-Tac-Toe grid using Square components.
 *
 * Props:
 *   - squares      : Array(9)     — current state of all nine squares.
 *   - winningLine  : Array(3)     — indices of squares that form the winning line.
 *   - onSquareClick: function     — callback invoked with the square index on click.
 */
function Board({ squares, winningLine, onSquareClick }) {
  /*
   * We build the board row-by-row so we can insert
   * row-break elements without extra wrapper divs.
   */
  const renderSquare = (index) => {
    const isWinning = winningLine.includes(index);

    return (
      <Square
        key={index}
        value={squares[index]}
        onClick={() => onSquareClick(index)}
        isWinning={isWinning}
      />
    );
  };

  const rows = [];
  for (let row = 0; row < 3; row++) {
    const cols = [];
    for (let col = 0; col < 3; col++) {
      cols.push(renderSquare(row * 3 + col));
    }
    rows.push(
      <div className="board-row" key={row}>
        {cols}
      </div>
    );
  }

  return <div className="board">{rows}</div>;
}

export default React.memo(Board);
