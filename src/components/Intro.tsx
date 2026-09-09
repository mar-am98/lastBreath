import { Html } from "@react-three/drei"

interface Props {
  onStart: () => void
}

export function IntroScreen({ onStart }: Props) {
  return (
    <Html fullscreen>
      <div className="w-full h-full flex flex-col items-center justify-between p-12 backdrop-blur-[1px] relative select-none">
        <div className="flex flex-col items-center mt-10">
          <h1
            className="text-7xl font-black tracking-wider text-center"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              background: 'linear-gradient(180deg, #ffffff 0%, #06b6d4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 25px rgba(6, 182, 212, 0.6))',
            }}
          >
            LAST BREATH
          </h1>
          <p
            className="text-slate-300 mt-2 text-lg tracking-wide text-center max-w-md font-light"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Don't go outside... unless you have to.
          </p>
        </div>

        <div className="mb-12 flex flex-col items-center">
          <button
            onClick={onStart}
            className="relative group px-12 py-4 text-xl font-black text-black
                       bg-cyan-400 hover:bg-cyan-300 transition-all duration-300
                       shadow-[0_0_30px_rgba(6,182,212,0.8)] hover:shadow-[0_0_50px_rgba(6,182,212,1)]
                       cursor-pointer tracking-widest uppercase transform hover:scale-105 active:scale-95"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              clipPath: "polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)"
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              ▶ PLAY
            </span>
          </button>
        </div>

        <div className="absolute left-4 bottom-12 text-xs text-white z-10 opacity-70 hover:opacity-100 transition-opacity">
          <span>3D Assets: </span>
          <a href="https://sketchfab.com/3d-models/cute-astronaut-11bba8ead8a74de58ed3d4a2ea83f50c" target="_blank" rel="noreferrer" className="hover:underline">
            Cute Astronaut
          </a>
          <span> & </span>
          <a href="https://sketchfab.com/3d-models/lightning-capsule-1477900e393d468ebfef7e7540ed69b6" target="_blank" rel="noreferrer" className="hover:underline">
            Lightning Capsule
          </a>
        </div>

      </div>
    </Html>
  )
}