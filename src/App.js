import { useState } from "react";

// All functions representing components start with a capital letter
// The individual squares of the Tic-Tac-Toe Table (they're really just stylized buttons)
function Square({ value, onSquareClick }) {
  return <button className="square" onClick={onSquareClick}>{value}</button>;
}

// The Tic-Tac-Toe game board
export default function Board() {
  const [xisNext, setXIsNext] = useState(true);
  // Store the board state in a flat array
  const [squares, setSquares] = useState(Array(9).fill(null));
  const winner = calculateWinner(squares);
  let status = winner ? "Winner: " + winner :
                        "Next player: " + (xisNext ? "X" : "O");

  function handleClick(i) {
    // Prevent the user from resetting their option
    if (squares[i] || calculateWinner(squares))
      return;
    // Immutability, copy, change, and set
    const nextSquares = squares.slice();
    nextSquares[i] = xisNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xisNext);
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)}/>
        <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
        <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
        <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
        <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
        <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
        <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
      </div>
    </>
  );
}

// Helper functions start with a lower letter
// If someone wins, returns the letter of the winner. Otherwise, returns null.
function calculateWinner(squares) {
  // The 8 "win" configurations in tic-tac-toe
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let line of lines) {
    const [a, b, c] = line;
    // Check is a is not null, then check if all the squares are equal to each other
    if (squares[a] && squares[b] === squares[b] && squares[a] === squares[c])
      return squares[a];
  }
  return null;
}