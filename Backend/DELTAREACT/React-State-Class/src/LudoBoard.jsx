import {useState} from 'react'

export default function LudoBoard() {
    let [moves, setMoves] = useState({blue: 0, red: 0, green: 0, yellow: 0});

    let updateBlue = () => {
        setMoves({...moves, blue: moves.blue + 1});
    };
    let updateYellow = () => {
        setMoves({...moves, yellow: moves.yellow + 1});
    };
    let updateGreen = () => {
        setMoves({...moves, green: moves.green + 1});
    };
    let updateRed = () => {
        setMoves({...moves, red: moves.red + 1});
    };

    return(
        <>
        <p>Game Begins</p>
        <div className="board">
            <p>Blue Moves = {moves.blue}</p>
            <button style={{backgroundColor: 'blue', borderRadius: '5px'}} onClick={updateBlue}>+1</button> 
        </div>
        <div className="board">
            <p>Yellow Moves = {moves.yellow}</p>
            <button style={{backgroundColor: 'yellow', color: 'black', borderRadius: '5px'}} onClick={updateYellow}>+1</button> 
        </div>
        <div className="board">
            <p>Green Moves = {moves.green}</p>
            <button style={{backgroundColor: 'green', borderRadius: '5px'}} onClick={updateGreen}>+1</button> 
        </div>
        <div className="board">
            <p>Red Moves = {moves.red}</p>
            <button style={{backgroundColor: 'red', borderRadius: '5px'}} onClick={updateRed}>+1</button> 
        </div>

        </>
    )

}