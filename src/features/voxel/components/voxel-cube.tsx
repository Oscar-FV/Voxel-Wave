
import { useMemo } from 'react'
import { buildVoxelGrid } from '../build-voxel-grid'
import { Voxel } from './voxel'

type VoxelCubeProps = {
  size?: number
  spacing?: number
  color?: string
}

export function VoxelCube({
  size = 20,
  spacing = 1,
  color = '#8b5cf6',
}: VoxelCubeProps) {
  const voxels = useMemo(() => buildVoxelGrid({ size, spacing }), [size, spacing])

  return (
    <>
      {voxels.map((voxel, index) => (
        <Voxel
          key={`${voxel.x}-${voxel.y}-${voxel.z}-${index}`}
          position={voxel.position}
          color={color}
          size={1}
        />
      ))}
    </>
  )
}
