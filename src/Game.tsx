import { Suspense, useMemo } from "react"
import Ground from "./components/Ground"
import Scene from "./components/Scene"
import Player from "./components/Player"
import { KeyboardControls, type KeyboardControlsEntry } from "@react-three/drei"
import { Controls, type ControlType } from "./types"
import StationEnergyBar from "./components/EnergyBar"


function Game() {
  const controls = useMemo<KeyboardControlsEntry<ControlType>[]>(
    () => [
      { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
      { name: Controls.back, keys: ["ArrowDown", "KeyS"] },
      { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
      { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
    ],
    []
  )
  return (
    <>
      <KeyboardControls map={controls}>
        <Scene>
          <Ground />
          <Suspense fallback={null}>
            <Player />
          </Suspense>
        </Scene>
      </KeyboardControls>
      <StationEnergyBar />
    </>
  )
}

export default Game