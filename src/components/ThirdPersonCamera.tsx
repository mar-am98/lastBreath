import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

interface ThirdPersonCameraProps {
  playerRef: React.RefObject<THREE.Group | null>
}

export default function ThirdPersonCamera({ playerRef }: ThirdPersonCameraProps) {
  const currentPosition = useRef(new THREE.Vector3(0, 0, 15))
  const currentLookAt = useRef(new THREE.Vector3(0, -8, 0))

  useFrame(({ camera }) => {
    if (!playerRef.current) return

    const playerPos = playerRef.current.position
    const idealOffset = new THREE.Vector3(0, 10, 25)
    idealOffset.add(playerPos)

    const idealLookAt = new THREE.Vector3(0, 4, 0)
    idealLookAt.add(playerPos)

    currentPosition.current.lerp(idealOffset, 0.08)
    currentLookAt.current.lerp(idealLookAt, 0.08)

    camera.position.copy(currentPosition.current)
    camera.lookAt(currentLookAt.current)
  })

  return null
}