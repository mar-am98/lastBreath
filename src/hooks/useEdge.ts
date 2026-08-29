import type * as THREE from "three"
import { GROUND_RADIUS } from "../types"

export function useEdge() {
  return (
    groupRef: React.RefObject<THREE.Group | null>,
    distanceFromCenter: number,
    isFloating: boolean
  ): boolean => {
    if (!groupRef.current) return false

    const isAtEdge = distanceFromCenter >= GROUND_RADIUS

    if (!isFloating && isAtEdge) {
      const angle = Math.atan2(
        groupRef.current.position.x,
        groupRef.current.position.z
      )
      groupRef.current.position.x = Math.sin(angle) * GROUND_RADIUS
      groupRef.current.position.z = Math.cos(angle) * GROUND_RADIUS
    }

    return isAtEdge
  }
}