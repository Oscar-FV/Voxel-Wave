import type { Vector3Tuple } from 'three'

type BuildVoxelCubeOptions = {
  size?: number
  voxelSize?: number
}

export function buildVoxelCube({
  size = 20,
  voxelSize = 1,
}: BuildVoxelCubeOptions = {}): Vector3Tuple[] {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('Voxel cube size must be a positive integer.')
  }

  if (!Number.isFinite(voxelSize) || voxelSize <= 0) {
    throw new RangeError('Voxel size must be a positive number.')
  }

  const positions: Vector3Tuple[] = []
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

        positions.push([
          (x - offset) * voxelSize,
          (y - offset) * voxelSize,
          (z - offset) * voxelSize,
        ])
      }
    }
  }

  return positions
}
