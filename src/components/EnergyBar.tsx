import { GameStore } from "../hooks/Store"

function StationEnergyBar() {
  const stationEnergy = GameStore((state) => state.stationEnergy)

  return (
    <div className="absolute bottom-5 left-5 w-62 text-white font-sans z-10 select-none">
      <div className="mb-1 text-sm flex justify-between items-center font-medium">
        <span>Station Life: {Math.round(stationEnergy)}%</span>
      </div>
      <div className="w-full h-4 bg-[#333] rounded-lg overflow-hidden border border-blue-500 shadow-md">
        <div className={`h-full transition-[width,background] duration-300 ease-out ${stationEnergy > 25 ? "bg-blue-500" : "bg-red-500"}`} style={{ width: `${stationEnergy}%` }} />
      </div>
    </div>
  )
}

export default StationEnergyBar