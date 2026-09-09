import { Sparkles } from "@react-three/drei"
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
      <color attach="background" args={['#020208']} />
      
      <Sparkles
        count={2000}
        scale={[100, 100, 100]}
        size={4}
        speed={0.4}
        color="#e5ff4f"
      />

      <Sparkles
        count={600}
        scale={[60, 40, 60]}
        size={3}
        speed={0.3}
        color="#38bdf8"
        opacity={0.6}
      />
      
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[8, 12, 8]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
      />

      <pointLight 
        position={[0, 8, 15]} 
        intensity={1.2} 
        color="#ffffff" 
        distance={40} 
      />

      {children}
    </Canvas>
  )
}

export default Scene