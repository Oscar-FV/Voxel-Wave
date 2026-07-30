import type { VoxelData } from './voxel-types'

type BuildVoxelGridOptions = {
  size?: number
  spacing?: number
}

const DEFAULT_SIZE = 20
const DEFAULT_SPACING = 1

export const buildVoxelGrid = ({
  size = DEFAULT_SIZE,
  spacing = DEFAULT_SPACING,
}: BuildVoxelGridOptions = {}) => {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('Voxel grid size must be a positive integer.')
  }

  if (!Number.isFinite(spacing) || spacing <= 0) {
    throw new RangeError('Voxel grid spacing must be a positive number.')
  }

  const voxels: VoxelData[] = []
  const offset = (size - 1) / 2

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
            (x - offset) * spacing,
            (y - offset) * spacing,
            (z - offset) * spacing,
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
