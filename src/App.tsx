import { AdaptiveDpr, OrbitControls, Stats } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { DirectionalLight } from 'three'
import './App.css'
import { VoxelCube } from './features/voxel/components/voxel-cube'

function CameraLight() {
  const lightRef = useRef<DirectionalLight>(null)

  useFrame(({ camera }) => {
    lightRef.current?.position.copy(camera.position)
  })

  return (
    <directionalLight
      ref={lightRef}
      intensity={0.8}
      color="#38bdf8"
    />
  )
}

function Scene() {
  return (
    <>
      <hemisphereLight
        color="#dbeafe"
        groundColor="#111827"
        intensity={0.8}
      />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <CameraLight />
      <VoxelCube size={20} voxelSize={0.4} color="#8b5cf6" />
      <AdaptiveDpr />
      {import.meta.env.DEV && <Stats />}
      <OrbitControls
        enablePan={false}
        // autoRotate
        // autoRotateSpeed={0.6}
        minDistance={7}
        maxDistance={18}
        regress
      />
    </>
  )
}

function App() {
  return (
    <main className="app-shell">
      <section className="hero-panel">
        <p className="eyebrow">VoxelWave</p>
        <h1>Instanced voxel experiments</h1>
        <p className="hero-copy">
          Explore a lightweight WebGL scene built from thousands of GPU-instanced voxels.
        </p>
      </section>

      <section className="canvas-panel" aria-label="Interactive 3D voxel scene">
        <Canvas
          camera={{ position: [8, 6, 10], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          shadows
        >
          <Scene />
        </Canvas>
      </section>
    </main>
  )
}

export default App
