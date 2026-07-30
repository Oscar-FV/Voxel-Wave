import { useMemo } from 'react'
import { BoxGeometry, MeshStandardMaterial } from 'three'

type VoxelProps = {
  position: [number, number, number]
  size?: number
  color?: string
}

const VOXEL_SIZE = 0.35
const sharedGeometry = new BoxGeometry(1, 1, 1)

export function Voxel({
  position,
  size = VOXEL_SIZE,
  color = '#8b5cf6',
}: VoxelProps) {
  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color,
        emissive: '#1e1b4b',
        roughness: 0.25,
        metalness: 0.2,
      }),
    [color],
  )

  return (
    <mesh
      position={position}
      castShadow
      receiveShadow
      geometry={sharedGeometry}
      material={material}
      scale={size}
    />
  )
}
