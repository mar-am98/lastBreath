import * as THREE from "three"
import { useGLTF } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useEffect, useState, forwardRef } from "react"
import { useMovement } from "../hooks/useMovement"
import { useZoneStatus } from "../hooks/useZoneStatus"
import { GameStore } from "../hooks/Store"
import { useEdge } from "../hooks/useEdge"
import { OxygenShow, SpaceClick } from "./HtmlForPlayer"
import { usePlayerFloat } from "../hooks/usePlayerFloat"

const astronaut = "./cute_astronaut.glb"
useGLTF.preload(astronaut)

const BASE_Y = -9.2

interface PlayerProps {
  isPlaying?: boolean
}

const Player = forwardRef<THREE.Group, PlayerProps>(({ isPlaying = true }, ref)=> {
  const { scene } = useGLTF(astronaut)

  const isFloating = GameStore((state) => state.isFloating)
  const setIsFloating = GameStore((state) => state.setIsFloating)
  const updatePlayerPosition = GameStore((state) => state.updatePlayerPosition)

  const [showOxygen, setShowOxygen] = useState(false)
  const [isAtEdge, setIsAtEdge] = useState(false)

  const depositEnergyToStation = GameStore((state) => state.depositEnergyToStation)

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true
      }
    })

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;

      if (e.code === "Space") {
        if (isAtEdge && !isFloating) {
          setIsFloating(true)
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [scene, isAtEdge, isFloating, setIsFloating, isPlaying])

  const speed = isFloating ? 0.06 : 0.15
  const groupRef = ref as React.RefObject<THREE.Group>

  const updateMovement = useMovement(groupRef, speed)
  const updateZoneStatus = useZoneStatus()
  const applyEdgeBoundary = useEdge()

  usePlayerFloat(groupRef, isFloating)
  const gameOver = GameStore((state) => state.gameOver)

  useFrame((_, delta) => {
    if (!groupRef || !groupRef.current) return

    if (!isPlaying || gameOver) return

    updateMovement(delta)
    const distanceFromCenter = updateZoneStatus(groupRef, delta)

    updatePlayerPosition([
      groupRef.current.position.x,
      groupRef.current.position.y,
      groupRef.current.position.z,
    ])

    if (distanceFromCenter !== undefined) {
      const atEdge = applyEdgeBoundary(groupRef, distanceFromCenter, isFloating)
      setIsAtEdge(atEdge)
      setShowOxygen(isFloating && atEdge)

      if (!isFloating && !atEdge) {
        depositEnergyToStation()
      }
    }
  })

  return (
    <group ref={groupRef} position={[0, BASE_Y, 0]}>
      <primitive object={scene} scale={0.8} />

      {isPlaying && isAtEdge && !isFloating && <SpaceClick />}
      {isPlaying && showOxygen && <OxygenShow />}
    </group>
  )
})

export default Player