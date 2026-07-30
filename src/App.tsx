import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import './App.css'
import { VoxelCube } from './features/voxel/components/voxel-cube'

function Scene() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <pointLight position={[-4, 3, -3]} intensity={0.7} color="#38bdf8" />
      <VoxelCube size={20} spacing={0.4} color="#8b5cf6" />
      <OrbitControls
        enablePan={false}
        // autoRotate
        // autoRotateSpeed={0.6}
        minDistance={7}
        maxDistance={18}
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
