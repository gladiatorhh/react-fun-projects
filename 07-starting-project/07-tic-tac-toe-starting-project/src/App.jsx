import { useState } from "react";

import GameBoard from "./components/GameBoard";
import Player from "./components/Player";
import Log from "./components/Log.jsx";

import { WINNING_COMBINATIONS } from "./winning-combinations.js";
import GameOver from "./components/GameOver.jsx";

const INiTIAL_PLAYERS = {
  X: "Player 1",
  O: "Player 2"
};

const INITIAL_STATE = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
]

function deriveWinner(players, boardState) {
  let winner = null;

  for (const combination of WINNING_COMBINATIONS) {
    console.log(combination)
    const firstColumn = boardState[combination[0].row][combination[0].column];
    const secondColumn = boardState[combination[1].row][combination[1].column];
    const thirdColumn = boardState[combination[2].row][combination[2].column];

    if (firstColumn && firstColumn === secondColumn && firstColumn == thirdColumn) {
      winner = players[firstColumn];
    }
  }
  return winner
}

function deriveBoardState(gameTurns) {
  let boardState = [...INITIAL_STATE.map(state => [...state])];

  for (const turn of gameTurns) {
    const { square, player } = turn;
    boardState[square.row][square.col] = player;
  }
  return boardState;
}

function getActivePlayer(turns) {
  let playerSymbol = "X";

  if (turns.length > 0 && turns[0].player === "X")
    playerSymbol = "O";

  return playerSymbol;
}


function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const [players, setPlayers] = useState(INiTIAL_PLAYERS);

  const activePlayer = getActivePlayer(gameTurns);
  const boardState = deriveBoardState(gameTurns);
  let winner = deriveWinner(players, boardState);

  let draw = gameTurns.length === 9 && !winner;

  function squareSelectHandler(rowIndex, colIndex) {
    setGameTurns(turns => {
      let playerSymbol = getActivePlayer(gameTurns);

      return [{
        square: { row: rowIndex, col: colIndex },
        player: playerSymbol,
      }, ...turns]
    });
  }

  function restartHandler() {
    setGameTurns([]);
  }

  function changeNameHandler(symbol, value) {
    setPlayers(players => {
      return { ...players, [symbol]: value };
    })
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name={players.X} symbol="X" isActive={activePlayer === "X"} onEdit={changeNameHandler} />
          <Player name={players.O} symbol="O" isActive={activePlayer === "O"} onEdit={changeNameHandler} />
        </ol>
        {(winner || draw) && <GameOver winner={winner} onRestart={restartHandler} />}
        <GameBoard onSquareSelect={squareSelectHandler} boardState={boardState} />
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}

export default App
