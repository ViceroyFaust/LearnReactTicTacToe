import { useState } from "react";

// The individual squares of the Tic-Tac-Toe Table (they're really just stylized buttons)
function Square() {
  // The state provided by React. I wonder, how does it really work?
  const [value, setValue] = useState(null);

  // Can't get over how JS allows functions to have functions 0_0
  function handleClick() {
    setValue('X')
  }

  return <button
          className="square"
          onClick={handleClick}
          >
            {value}
          </button>;
}

// The Tic-Tac-Toe game board
export default function Board() {
  return (
    <>
      <div className="board-row">
        <Square />
        <Square />
        <Square />
      </div>
      <div className="board-row">
        <Square />
        <Square />
        <Square />
      </div>
      <div className="board-row">
        <Square />
        <Square />
        <Square />
      </div>
    </>
  );
}
