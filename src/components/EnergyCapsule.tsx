import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import { Line, useGLTF } from "@react-three/drei"
import * as THREE from "three"
import type { CapsuleData } from "../types"

interface Props {
  data: CapsuleData
  isCollecting: boolean
  onCollected: () => void
}

useGLTF.preload("./lightning_capsule.glb")

export function EnergyCapsule({ data, isCollecting, onCollected }: Props) {
  const { scene } = useGLTF("./lightning_capsule.glb")
  const groupRef = useRef<THREE.Group>(null)
  const collectProgress = useRef(0)

  const clonedScene = useMemo(() => {
    return scene.clone(true)
  }, [scene])

  useFrame((_, delta) => {
    if (groupRef.current && !isCollecting) {
      groupRef.current.rotation.y += delta * 1.2
    }

    if (isCollecting && groupRef.current) {
      collectProgress.current += delta * 2.5
      const t = Math.min(1, collectProgress.current)
      const scale = t < 0.3 ? 1 + t * 2 : Math.max(0, 1.6 - (t - 0.3) * 2.3)
      groupRef.current.scale.setScalar(scale)
      groupRef.current.position.y += delta * 3

      if (t >= 1) {
        onCollected()
      }
    }
  })

  return (
    <group position={data.position}>
      <group ref={groupRef}>
        <primitive object={clonedScene} scale={0.5} />
      </group>

      {!isCollecting && (
      <Line
        points={[
          [0, 0, 0],
          [0, -9.2 - data.position[1], 0],
        ]}
        color="#00f2fe"
        lineWidth={0.4}
        transparent
        opacity={0.2}
      />
    )}
    </group>
  )
}