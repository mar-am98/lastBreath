import { useState, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { GameStore } from "./Store"
import type { CapsuleData } from "../types"
import RandomCaps from "../components/RandomCaps"
import generateSingleCapsule from "../components/generateSingleCapsule"

const RESPAWN_DELAY = 40

export function useCapsules(groupRef: React.RefObject<THREE.Group | null>) {
  const isFloating = GameStore((state) => state.isFloating)
  const addCarriedEnergy = GameStore((state) => state.addCarriedEnergy)
  const collectedCaps = GameStore((state) => state.collectedCaps)
  const collectCaps = GameStore((state) => state.collectCaps)

  const [capsules, setCapsules] = useState<CapsuleData[]>(RandomCaps)
  const [collectingIds, setCollectingIds] = useState<Set<string>>(new Set())
  const respawnTimers = useRef<Map<string, number>>(new Map())

  const playerBox = useRef(new THREE.Box3())
  const capsuleBox = useRef(new THREE.Box3())

  useFrame((_, delta) => {
    if (respawnTimers.current.size > 0) {
      respawnTimers.current.forEach((timeLeft, oldId) => {
        const newTime = timeLeft - delta
        if (newTime <= 0) {
          respawnTimers.current.delete(oldId)
          setCapsules((prev) => [...prev, generateSingleCapsule()])
        } else {
          respawnTimers.current.set(oldId, newTime)
        }
      })
    }

    if (!groupRef.current || !isFloating) return

    playerBox.current.setFromObject(groupRef.current)

    capsules.forEach((capsule) => {
      if (collectedCaps.includes(capsule.id)) return
      if (collectingIds.has(capsule.id)) return

      const [capX, capY, capZ] = capsule.position
      const capMin = new THREE.Vector3(capX - 0.25, capY - 0.4, capZ - 0.25)
      const capMax = new THREE.Vector3(capX + 0.25, capY + 0.4, capZ + 0.25)
      capsuleBox.current.set(capMin, capMax)

      if (playerBox.current.intersectsBox(capsuleBox.current)) {
        setCollectingIds((prev) => {
          if (prev.has(capsule.id)) return prev
          const next = new Set(prev)
          next.add(capsule.id)
          return next
        })
        addCarriedEnergy(capsule.energyValue)
        respawnTimers.current.set(capsule.id, RESPAWN_DELAY)
      }
    })
  })

  const markFullyCollected = (id: string) => {
    collectCaps(id)
    setCollectingIds((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  return { capsules, collectingIds, markFullyCollected }
}