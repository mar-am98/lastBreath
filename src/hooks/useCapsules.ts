import { useState } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { GameStore } from "./Store"
import type { CapsuleData } from "../types"
import RandomCaps from "../components/RandomCaps"

export function useCapsules(groupRef: React.RefObject<THREE.Group | null>) {
  const isFloating = GameStore((state) => state.isFloating)
  const addCarriedEnergy = GameStore((state) => state.addCarriedEnergy)
  const collectedCaps = GameStore((state) => state.collectedCaps)
  const collectCaps = GameStore((state) => state.collectCaps)

  const [capsules] = useState<CapsuleData[]>(RandomCaps)

  useFrame(() => {
    if (!groupRef.current || !isFloating) return

    const playerPos = groupRef.current.position

    capsules.forEach((capsule) => {
      if (collectedCaps.includes(capsule.id)) return

      const [capX, capZ] = capsule.position
      const dx = playerPos.x - capX
      const dz = playerPos.z - capZ
      const horizontalDistance = Math.sqrt(dx * dx + dz * dz)
      if (horizontalDistance < 1.5) {
        collectCaps(capsule.id)
        addCarriedEnergy(capsule.energyValue)
      }
    })
  })

  return capsules
}