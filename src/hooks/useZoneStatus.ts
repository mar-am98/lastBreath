import type * as THREE from "three"
import { GameStore } from "./Store"
import { GROUND_RADIUS } from "../types"

export function useZoneStatus() {
  const decOx = GameStore((state) => state.decreaseOx)
  const incOx = GameStore((state) => state.increaseOx)
  const setSafeZone = GameStore((state) => state.setSafeZone)
  const isFloating = GameStore((state) => state.isFloating)
  const setIsFloating = GameStore((state) => state.setIsFloating)
  const decStation = GameStore((state) => state.decStationEnergy)

  return (groupRef: React.RefObject<THREE.Group | null>, delta: number) => {
    if (!groupRef.current) return 0

    const distanceFromCenter = Math.sqrt(
      groupRef.current.position.x ** 2 + groupRef.current.position.z ** 2
    )

    const isOnGround = distanceFromCenter < GROUND_RADIUS

    if (isOnGround && isFloating) {
      setIsFloating(false)
    }

    const inSafeZone = isOnGround && !isFloating
    setSafeZone(inSafeZone)

    const stationDecayRate = isFloating ? 0.15 : 0.4
    decStation(stationDecayRate * delta)

    if (inSafeZone) {
      incOx(5 * delta)
    } else if (isFloating) {
      decOx(4 * delta)
    }
    
    return distanceFromCenter
  }
}