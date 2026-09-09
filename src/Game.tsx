import { Suspense, useMemo, useRef, useState } from "react"
import Ground from "./components/Ground"
import Scene from "./components/Scene"
import Player from "./components/Player"
import ThirdPersonCamera from "./components/ThirdPersonCamera"
import { IntroCamera } from "./components/IntroCamera"
import { KeyboardControls, type KeyboardControlsEntry } from "@react-three/drei"
import { Controls, type ControlType } from "./types"
import StationEnergyBar from "./components/EnergyBar"
import { CapsulesGroup } from "./components/CapsulesGroup"
import * as THREE from "three"
import GameOver from "./components/GameOver"
import { IntroScreen } from "./components/Intro"
import { StoryIntro } from "./components/StoryIntro"
import { GameStore } from "./hooks/Store"

function Game() {
  const playerRef = useRef<THREE.Group>(null)
  const gameOver = GameStore((state) => state.gameOver)

  const controls = useMemo<KeyboardControlsEntry<ControlType>[]>(
    () => [
      { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
      { name: Controls.back, keys: ["ArrowDown", "KeyS"] },
      { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
      { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
    ],
    []
  )

  const [stage, setStage] = useState<'intro' | 'story' | 'playing'>('intro')

  const isPlaying = stage === 'playing'
  const canControl = isPlaying && !gameOver

  return (
    <KeyboardControls map={canControl ? controls : []}>
      <Scene>
        {stage === 'intro' ? (
          <IntroCamera />
        ) : (
          <ThirdPersonCamera playerRef={playerRef} />
        )}

        <Ground />
        <Suspense fallback={null}>
          <Player ref={playerRef} isPlaying={canControl} />
          <CapsulesGroup groupRef={playerRef} />
        </Suspense>

        {stage === 'intro' && (
          <IntroScreen onStart={() => setStage('story')} />
        )}
      </Scene>

      {stage === 'story' && (
        <StoryIntro onContinue={() => setStage('playing')} />
      )}

      {isPlaying && (
        <>
          <StationEnergyBar />
          <GameOver />
        </>
      )}
    </KeyboardControls>
  )
}

export default Game