import { GameStore } from '../hooks/Store'

function GameOver() {
  const gameOver = GameStore((state) => state.gameOver)
  const restart = GameStore((state) => state.restart)
  const collectedCaps = GameStore((state) => state.collectedCaps)

  if (!gameOver) return null

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm select-none p-6">
      <h1
        className="text-6xl md:text-8xl font-black tracking-wider text-center mb-2"
        style={{
          fontFamily: "'Orbitron', sans-serif",
          color: '#ef4444',
          filter: 'drop-shadow(0 0 35px rgba(239, 68, 68, 0.8))',
        }}
      >
        GAME OVER
      </h1>

      <p
        className="text-slate-300 text-base md:text-lg tracking-wide text-center max-w-md font-light mb-8"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <span className="text-slate-400 font-mono text-md uppercase tracking-widest">
          Capsules Collected:
        </span>
        <span className="text-2xl font-black text-cyan-400 font-mono ml-1">
          {collectedCaps.length}
        </span>
      </p>
      <button
        onClick={restart}
        className="relative px-12 py-4 text-xl font-black text-white bg-red-600 hover:bg-red-500 
                   transition-all duration-200 shadow-[0_0_30px_rgba(239,68,68,0.7)] hover:shadow-[0_0_50px_rgba(239,68,68,1)] 
                   cursor-pointer tracking-widest uppercase transform hover:scale-105 active:scale-95"
        style={{
          fontFamily: "'Orbitron', sans-serif",
          clipPath: "polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)"
        }}
      >
        <span className="flex items-center gap-2">
          ↻ RETRY
        </span>
      </button>

    </div>
  )
}

export default GameOver