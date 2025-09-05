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
        <div className="text-white">
            <p>Spel ID: {game._id}</p>
            <p>Namn: {username}</p>

            <div className="grid grid-cols-15 gap-1 max-w-fit">
                {game.field.map((tile, i) => {
                    return (
                        <div
                            key={i}
                            onClick={() => createMove(i)}
                            className="h-6 w-6 bg-gray-300 hover:bg-gray-600 font-bold flex items-center justify-center cursor-pointer text-black"
                        >
                            {tile === username && <p>X</p>}
                            {tile !== null && tile !== username && <p>O</p>}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Game
