import axios from "axios"

const Game = ({ game, username }) => {
    const createMove = (moveIndex) => {
        axios.post("http://localhost:3000/game/move", {
            gameId: game._id,
            player: username,
            moveIndex: moveIndex
        })
    }

    return (
        <>
            <p>Game ID: {game._id}</p>
            <p>Username: {username}</p>

            <div className="grid grid-cols-15 gap-1 max-w-fit">
                {game.field.map((tile, i) => {
                    return (
                        <div
                            key={i}
                            onClick={() => createMove(i)}
                            className="h-6 w-6 bg-gray-300 hover:bg-gray-600"
                        ></div>
                    )
                })}
            </div>
        </>
    )
}

export default Game
