import { useEffect, useState } from "react"
import Game from "./components/Game"
import axios from "axios"

function App() {
    const [game, setGame] = useState(null)
    const [usernameInput, setUsernameInput] = useState("")
    const [gameIdInput, setGameIdInput] = useState("")

    const createGame = async () => {
        const data = (await axios.post("http://localhost:3000/game/create")).data
        setGame(data)
    }

    const joinGame = async () => {
        const data = (await axios.get(`http://localhost:3000/game/${gameIdInput}`)).data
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
                    <div className="bg-gray-600 p-4 flex flex-col gap-4">
                        <input
                            onChange={(e) => setUsernameInput(e.target.value)}
                            type="text"
                            placeholder="Namn"
                            className="bg-gray-200 p-4"
                        />
                        <button onClick={() => createGame()} className="bg-green-400 p-4">
                            Skapa spel
                        </button>
                    </div>
                    <div className="bg-gray-600 p-4 flex flex-col gap-4">
                        <input
                            onChange={(e) => setUsernameInput(e.target.value)}
                            type="text"
                            placeholder="Namn"
                            className="bg-gray-200 p-4"
                        />
                        <input
                            onChange={(e) => setGameIdInput(e.target.value)}
                            type="text"
                            placeholder="Spel ID"
                            className="bg-gray-200 p-4"
                        />
                        <button onClick={() => joinGame()} className="bg-green-400 p-4">
                            Gå med i spel
                        </button>
                    </div>
                </>
            ) : (
                <Game game={game} username={usernameInput} />
            )}
        </main>
    )
}

export default App
