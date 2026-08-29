import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { Html } from "@react-three/drei"
import type { CapsuleData } from "../types"

interface Props {
  data: CapsuleData
}
function getCapsuleColor(value: number, isFake: boolean): string {
  if (isFake) return "#ef4444"
  if (value <= 3) return "#facc15"
  if (value <= 6) return "#22c55e"
  return "#06b6d4"
}

export function EnergyCapsule({ data }: Props) {
  const outerMeshRef = useRef<THREE.Mesh>(null)
  const innerMeshRef = useRef<THREE.Mesh>(null)

  const capsuleColor = getCapsuleColor(data.energyValue, data.isFake)

  useFrame((_, delta) => {
    if (outerMeshRef.current) {
      outerMeshRef.current.rotation.y += delta * 1.5
    }
    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.y -= delta * 2.5
      innerMeshRef.current.rotation.x += delta * 1.0
    }
  })

  return (
    <group position={data.position}>
      {/* capsule energy model */}
      
      <Html position={[0, 1.1, 0]} center>
        <div
          className={`font-black text-xs px-1.5 py-0.5 rounded backdrop-blur-md select-none border ${
            data.isFake
              ? "bg-red-950/80 text-red-400 border-red-500 animate-pulse"
              : "bg-slate-900/80 text-emerald-300 border-emerald-500/50"
          }`}
        >
          {data.isFake ? "-2%" : `+${data.energyValue}%`}
        </div>
      </Html>
      <pointLight color={capsuleColor} intensity={1.5} distance={3.5} />
    </group>
  )
}