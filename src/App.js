import { useState } from "react";

// All functions representing components start with a capital letter
// The individual squares of the Tic-Tac-Toe Table (they're really just stylized buttons)
function Square({ value, onSquareClick, highlight=false }) {
  if (highlight) {
    return <button className="square" style={{'background': '#00ff00'}} onClick={onSquareClick}>{value}</button>;
  } else {
    return <button className="square" onClick={onSquareClick}>{value}</button>;
  }
}

// The Tic-Tac-Toe game board
export function Board({ xIsNext, squares, onPlay }) {
  // Store the board state in a flat array
  const winningPattern = calculateWinner(squares);
  let status = determineStatus();

  function determineStatus() {
    if (winningPattern) {
      return "Winner: " + squares[winningPattern[0]];
    }
    if (areSquaresFull(squares)) {
      return "It's a draw"
    }
    return "Next player: " + (xIsNext ? "X" : "O");
  }

  function handleClick(i) {
    // Prevent the user from resetting their option
    if (squares[i] || calculateWinner(squares))
      return;
    // Immutability, copy, change, and set
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  const mySquares = squares.map((item, index) => {
      return <Square value={squares[index]}
      highlight={winningPattern != null && winningPattern.indexOf(index) >= 0}
      onSquareClick={() => handleClick(index)}
      key={"square" + String(index)} />
  });

  const myBoard = []
  for (let i = 0; i < 3; i++) {
    myBoard.push(
      <div className="board-row" key={"row" + String(i)}>{mySquares.slice(i * 3, i * 3 + 3)}</div>
    );
  }

  return (
    <>
      <div className="status">{status}</div>
      {myBoard}
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const ascendingToggleText = isAscending ? "Ascending" : "Descending";
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const newHistory = history.slice(0, currentMove + 1).concat([nextSquares]);
    setHistory(newHistory);
    setCurrentMove(newHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function toggleAscending() {
    setIsAscending(!isAscending);
  }

  const moves = history.map((squares, index, array) => {
    let move = isAscending ? index : array.length - 1 - index;
    let description = move > 0 ? "Go to move #" + move : "Go to game start";
    if (currentMove === move) {
      return (
        <li key={move}>
          You are at move #{move}
        </li>
      );
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
      </div>
      <div className="game-info">
        <button onClick={toggleAscending}>{ascendingToggleText}</button>
        <ul>
          {moves}
        </ul>
      </div>
    </div>
  );
}

// Helper functions start with a lower letter
// If someone wins, returns the win pattern. Otherwise, returns null.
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
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
      return line;
  }
  return null;
}

// If the board is full, returns true. False otherwise.
function areSquaresFull(squares) {
  for (let value of squares) {
    if (!value) return false;
  }
  return true;
}