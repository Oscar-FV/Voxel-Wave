# VoxelWave

> A real-time, audio-reactive voxel visualizer built for the web.

---

# Vision

VoxelWave is not just a music visualizer.

The goal is to build a creative rendering engine capable of transforming audio into a living voxel sculpture.

Every voxel should feel alive.

The project prioritizes visual quality, experimentation and creativity over business requirements.

---

# Core Principles

- Creativity over perfection.
- Visual experience first.
- Keep the architecture clean.
- Optimize only when necessary.
- Build features incrementally.
- Have fun.

---

# Initial MVP

## Rendering - DONE

- Render a voxel cube.
- Only render surface voxels.
- Orbit camera.
- Dynamic lighting.
- 60 FPS.

## Audio

- Load local audio files.
- Analyze audio using the Web Audio API.
- Obtain FFT frequency data.
- Detect beats.

## Animation

Each voxel should be capable of reacting independently.

Possible properties:

- Position
- Scale
- Rotation
- Color
- Emissive intensity
- Energy

---

# Long Term Vision

VoxelWave should evolve into a voxel rendering engine capable of rendering different structures.

Examples:

- Cube
- Sphere
- Tunnel
- Infinite terrain
- Custom voxel models

The audio system should remain independent from the renderer.

---

# Systems

## Voxel System

Responsible for:

- Voxel generation
- Spatial indexing
- Rendering
- Instancing

## Audio System

Responsible for:

- FFT
- Beat detection
- Frequency bands
- BPM estimation

## Animation System

Responsible for:

- Wave propagation
- Noise
- Spring animations
- Energy decay

## Rendering System

Responsible for:

- Lights
- Camera
- Postprocessing
- Bloom
- Tone mapping

---

# Technical Stack

- React
- TypeScript
- Vite
- React Three Fiber
- Three.js
- Web Audio API
- Leva
- Postprocessing

---

# Performance Goals

Current implementation:

- Individual meshes

Future implementation:

- InstancedMesh

Possible future:

- GPU Instancing
- Custom shaders
- Compute shaders

---

# Coding Style

Prefer composition.

Prefer readable code over clever code.

Keep systems isolated.

Avoid premature optimization.

Every function should have a single responsibility.

---

# Folder Structure

src/

    features/
        voxel/
        audio/
        rendering/
        animation/
        controls/

    shared/
        shaders/
        math/
        utils/

---

# Future Ideas

- Spotify desktop integration.
- Shader-based animations.
- Audio-reactive particles.
- Volumetric lighting.
- Camera choreography.
- Recording/exporting videos.
- Different color palettes.
- Different visualizer modes.

---

# Definition of Success

Someone should be able to open the project and say:

"Wait... this runs in the browser?"