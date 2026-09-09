import { useFrame } from "@react-three/fiber"
import { useRef } from "react"

export function IntroCamera() {
  const angleRef = useRef(0)

  useFrame((state, delta) => {
    angleRef.current += delta * 0.2
    const distance = 30
    state.camera.position.x = Math.sin(angleRef.current) * distance
    state.camera.position.z = Math.cos(angleRef.current) * distance
    state.camera.position.y = 4
    state.camera.lookAt(0, 1, 0)
  })

  return null
}