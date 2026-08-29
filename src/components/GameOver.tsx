import { GameStore } from '../hooks/Store'

function GameOver() {
  const gameOver = GameStore((state) => state.gameOver)
//   const restart = GameStore((state) => state.restart)

  if (!gameOver) return null

  return (
    <div className={'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white bg-black p-7 text-center rounded z-20 font-sans'} >
      <h2>GAME OVER</h2>
      <button
        // onClick={restart}
      >
        Restart
      </button>
    </div>
  )
}

export default GameOver