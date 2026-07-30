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
      <OrbitControls enablePan={false}  autoRotateSpeed={0.6} />
    </>
  )
}

function App() {
  return (
    <main className="app-shell">
      <section className="hero-panel">
        <p className="eyebrow">React Three Fiber</p>
        <h1>Interactive 3D canvas</h1>
        <p className="hero-copy">
          This scene is rendered with a real WebGL canvas powered by React Three Fiber.
        </p>
      </section>

      <section className="canvas-panel">
        <Canvas camera={{ position: [3, 3, 6], fov: 50 }} shadows>
          <Scene />
        </Canvas>
      </section>
    </main>
  )
}

export default App
