import type { VoxelData } from './voxel-types'

type BuildVoxelGridOptions = {
  size?: number
  spacing?: number
}

export const buildVoxelGrid = ({ size = 20, spacing = 1 }: BuildVoxelGridOptions = {}) => {
  const voxels: VoxelData[] = []

  for (let x = 0; x < size; x += 1) {
    for (let y = 0; y < size; y += 1) {
      for (let z = 0; z < size; z += 1) {
        const isSurface =
          x === 0 ||
          x === size - 1 ||
          y === 0 ||
          y === size - 1 ||
          z === 0 ||
          z === size - 1

        if (!isSurface) continue

        voxels.push({
          position: [
            (x - (size - 1) / 2) * spacing,
            (y - (size - 1) / 2) * spacing,
            (z - (size - 1) / 2) * spacing,
          ],
          x,
          y,
          z,
        })
      }
    }
  }

  return voxels
}
