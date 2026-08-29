import { GameStore } from "../hooks/Store"

function OxygenBar() {
  const oxygen = GameStore((state) => state.oxygen)

  return (
    <div className="w-20 z-10 select-none pointer-events-none">
      <div className="w-full h-2 bg-zinc-800 rounded-xl border-2 border-amber-300 overflow-hidden shadow-lg">
        <div className={`h-full transition-[width,background] duration-200 ${oxygen > 30 ? "bg-green-400" : "bg-red-500"}`} style={{ width: `${oxygen}%` }}/>
      </div>
    </div>
  )
}

export default OxygenBar