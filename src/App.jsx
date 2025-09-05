import { useEffect, useState } from "react"
import Game from "./components/Game"
import axios from "axios"

function App() {
    const [game, setGame] = useState(null)
    const [username, setUsername] = useState("")

    const createGame = async () => {
        const data = (await axios.post("http://localhost:3000/game/create")).data
        setGame(data)
    }

    useEffect(() => {
        if (!game) return

        const interval = setInterval(async () => {
            try {
                const data = (await axios.get(`http://localhost:3000/game/${game._id}`)).data
                setGame(data)
                console.log("Game poll")
            } catch (e) {
                console.error(e)
            }
        }, 1500)

        return () => clearInterval(interval)
    }, [game])

    return (
        <main className="w-dvw h-dvh flex flex-col items-center justify-center gap-4">
            {!game ? (
                <>
                    <input
                        onChange={(e) => setUsername(e.target.value)}
                        type="text"
                        placeholder="Namn"
                        className="bg-gray-200 p-4"
                    />
                    <button onClick={() => createGame()} className="bg-green-400 p-4">
                        Create game
                    </button>
                </>
            ) : (
                <Game game={game} username={username} />
            )}
        </main>
    )
}

export default App
