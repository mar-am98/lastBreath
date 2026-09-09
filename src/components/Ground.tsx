import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { GROUND_RADIUS } from '../types'

function Ground() {
  const textures = useTexture({
    map: './moon_diff_texture.jpg',
    normalMap: './moon_nor_gl.jpg',
  })

  return (
    <mesh position={[0, -8, 0]} receiveShadow castShadow>
      <cylinderGeometry args={[GROUND_RADIUS + 2, GROUND_RADIUS + 2, 1, 128]} />
      <meshStandardMaterial
        map={textures.map}
        normalMap={textures.normalMap}
        onUpdate={(self) => {
          if (self.map) {
            self.map.wrapS = self.map.wrapT = THREE.RepeatWrapping
          }
          if (self.normalMap) {
            self.normalMap.wrapS = self.normalMap.wrapT = THREE.RepeatWrapping
          }
        }}
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  )
}

export default Ground
