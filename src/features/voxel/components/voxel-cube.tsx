
import { useLayoutEffect, useMemo, useRef } from 'react'
import { Matrix4 } from 'three'
import type { InstancedMesh } from 'three'
import { buildVoxelGrid } from '../build-voxel-grid'

type VoxelCubeProps = {
  size?: number
  spacing?: number
  voxelSize?: number
  color?: string
}

export function VoxelCube({
  size = 20,
  spacing = 1,
  voxelSize = spacing,
  color = '#8b5cf6',
}: VoxelCubeProps) {
  const voxels = useMemo(() => buildVoxelGrid({ size, spacing }), [size, spacing])
  const meshRef = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    const matrix = new Matrix4()

    voxels.forEach(({ position }, index) => {
      matrix.makeTranslation(...position)
      mesh.setMatrixAt(index, matrix)
    })

    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [voxels])

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, voxels.length]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[voxelSize, voxelSize, voxelSize]} />
      <meshStandardMaterial
        color={color}
        emissive="#1e1b4b"
        roughness={0.25}
        metalness={0.2}
      />
    </instancedMesh>
  )
}
