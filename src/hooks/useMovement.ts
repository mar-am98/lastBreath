import { useKeyboardControls } from "@react-three/drei"
import type { ControlType } from "../types"
import type * as THREE from "three"

export function useMovement(
  groupRef: React.RefObject<THREE.Group | null>,
  speed: number
) {
  const [, getKeys] = useKeyboardControls<ControlType>()

  return (delta: number) => {
    if (!groupRef.current) return

    const { forward, back, left, right } = getKeys()
    let moveX = 0
    let moveZ = 0
    const moveSpeed = speed * delta * 60

    if (forward) moveZ -= moveSpeed
    if (back) moveZ += moveSpeed
    if (left) moveX -= moveSpeed
    if (right) moveX += moveSpeed

    if (moveX !== 0 || moveZ !== 0) {
      groupRef.current.position.x += moveX
      groupRef.current.position.z += moveZ
      groupRef.current.rotation.y = Math.atan2(moveX, moveZ)
    }
  }
}