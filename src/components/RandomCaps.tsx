import { GROUND_RADIUS, type CapsuleData } from "../types"

function RandomCaps(): CapsuleData[] {
  const list: CapsuleData[] = []
  const fakeCapsule = new Set<number>()
  const CAPSULE_COUNT = 20
  const GROUND_Y = -8.0 

  while (fakeCapsule.size < 2) {
    fakeCapsule.add(Math.floor(Math.random() * CAPSULE_COUNT))
  }

  for (let i = 0; i < CAPSULE_COUNT; i++) {
    const angle = Math.random() * Math.PI * 2
    const distanceOffset = 15 + Math.random() * 30
    const distance = GROUND_RADIUS + distanceOffset
    const height = GROUND_Y + (4 + Math.random() * 22)

    const x = Math.sin(angle) * distance
    const y = height
    const z = Math.cos(angle) * distance

    const isFake = fakeCapsule.has(i)

    const total3DDistance = Math.sqrt(x * x + (y - GROUND_Y) * (y - GROUND_Y) + z * z)
    const maxPossibleDist = GROUND_RADIUS + 45
    const normalizedDist = Math.min(1, Math.max(0, (total3DDistance - GROUND_RADIUS) / (maxPossibleDist - GROUND_RADIUS)))

    const energyValue = isFake
      ? -2 
      : Math.max(1, Math.min(10, Math.round(1 + normalizedDist * 9)))

    list.push({
      id: `capsule-${i}`,
      position: [x, y, z],
      energyValue,
      isFake,
    })
  }

  return list
}

export default RandomCaps