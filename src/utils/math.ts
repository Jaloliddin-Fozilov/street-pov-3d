import { CHUNK_SIZE } from '../data/streetsData';
import { ChunkCoordinate } from '../types';

export function worldToChunk(x: number, z: number): ChunkCoordinate {
  return {
    x: Math.floor((x + CHUNK_SIZE / 2) / CHUNK_SIZE),
    z: Math.floor((z + CHUNK_SIZE / 2) / CHUNK_SIZE),
  };
}

export function chunkToWorldCenter(chunkX: number, chunkZ: number): [number, number] {
  return [chunkX * CHUNK_SIZE, chunkZ * CHUNK_SIZE];
}

export function getSurroundingChunks(center: ChunkCoordinate, radius: number = 1): ChunkCoordinate[] {
  const chunks: ChunkCoordinate[] = [];
  for (let dx = -radius; dx <= radius; dx++) {
    for (let dz = -radius; dz <= radius; dz++) {
      chunks.push({
        x: center.x + dx,
        z: center.z + dz,
      });
    }
  }
  return chunks;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Returns a safe street-level viewing coordinate in front of a POI building
 * so teleporting lands on the open avenue rather than inside building colliders.
 */
export function getSafePOIViewPosition(pos: [number, number, number]): [number, number, number] {
  const chunk = worldToChunk(pos[0], pos[2]);
  const chunkCenterX = chunk.x * CHUNK_SIZE;
  const localX = pos[0] - chunkCenterX;
  // Place player on the avenue/sidewalk (local X ~ 4m) facing the building
  const safeX = localX > 10 ? chunkCenterX + 4 : pos[0] - 12;
  return [safeX, 1.2, pos[2]];
}
