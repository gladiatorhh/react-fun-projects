
export default function GameBoard({ onSquareSelect, boardState }) {

    function clickHandler(rowIndex, colIndex) {
        onSquareSelect(rowIndex, colIndex);
    }

    return (
        <ol id="game-board">
            {boardState.map((row, rowIndex) =>
                <li key={rowIndex}>
                    <ol>
                        {row.map((symbol, colIndex) => (
                            <li key={`${rowIndex}-${colIndex}`}>
                                <button onClick={() => clickHandler(rowIndex, colIndex)} disabled={symbol !== null}>{symbol}</button>
                            </li>
                        ))}
                    </ol>
                </li>)}
        </ol>
    );
}