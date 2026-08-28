import { Sparkles, OrbitControls } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import type React from "react"

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 10, 30],
        fov: 50,
      }}
    >
      <color attach="background" args={['#010111']} />
      <OrbitControls
        makeDefault
        target={[0, -4, 0]}
        maxPolarAngle={Math.PI / 2 - 0.05}
      />
      
      <Sparkles
        count={600}
        scale={[100, 100, 100]}
        size={6}
        speed={0.4}
        color="#e5ff4f"
      />
      
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[8, 12, 8]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      
      {children}
    </Canvas>
  )
}

export default Scene