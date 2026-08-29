import { useFrame } from "@react-three/fiber"
import { useEffect, useRef } from "react"
import * as THREE from "three"

const BASE_Y = -9.2
const MIN_HEIGHT = -10.0
const MAX_HEIGHT = 16.0

export function usePlayerFloat(
  groupRef: React.RefObject<THREE.Group | null>,
  isFloating: boolean
) {
  const keysPressed = useRef<{ space: boolean; shift: boolean }>({
    space: false,
    shift: false,
  })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") keysPressed.current.space = true
      if (e.code === "ShiftLeft" || e.code === "ShiftRight") keysPressed.current.shift = true
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") keysPressed.current.space = false
      if (e.code === "ShiftLeft" || e.code === "ShiftRight") keysPressed.current.shift = false
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return

    const elapsedTime = state.clock.getElapsedTime()

    if (isFloating) {
      const floatWave = Math.sin(elapsedTime * 2) * 0.1
      const verticalSpeed = 8.0 * delta
      let currentY = groupRef.current.position.y

      if (keysPressed.current.space) {
        currentY += verticalSpeed
      }
      if (keysPressed.current.shift) {
        currentY -= verticalSpeed
      }

      const targetY = THREE.MathUtils.clamp(
        currentY + floatWave * delta,
        MIN_HEIGHT,
        MAX_HEIGHT
      )

      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        0.1
      )

      groupRef.current.rotation.z = Math.sin(elapsedTime * 1.5) * 0.1
      groupRef.current.rotation.x = Math.cos(elapsedTime * 1.2) * 0.08
    } else {
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        BASE_Y,
        0.1
      )
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        0,
        0.1
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0,
        0.1
      )
    }
  })
}