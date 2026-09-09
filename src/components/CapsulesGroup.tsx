import { useCapsules } from "../hooks/useCapsules"
import { GameStore } from "../hooks/Store"
import { EnergyCapsule } from "./EnergyCapsule"
import * as THREE from 'three'

interface Props {
  groupRef: React.RefObject<THREE.Group | null>
}

export function CapsulesGroup({ groupRef }: Props) {
  const { capsules, collectingIds, markFullyCollected } = useCapsules(groupRef)
  const collectedCaps = GameStore((state) => state.collectedCaps)

  return (
    <group>
      {capsules.map((cap) =>
        !collectedCaps.includes(cap.id) && (
          <EnergyCapsule
            key={cap.id}
            data={cap}
            isCollecting={collectingIds.has(cap.id)}
            onCollected={() => markFullyCollected(cap.id)}
          />
        )
      )}
    </group>
  )
}