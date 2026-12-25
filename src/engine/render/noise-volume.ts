const UNITS = 24
const SAMPLES = 4
export const VOLUME_SIZE = UNITS * SAMPLES

/** A small block of smooth noise that repeats every 24 units, four samples to the unit. Clouds and rock use it. */
export function noiseVolume() {
  let seed = 7
  const slopes = Float32Array.from({ length: UNITS ** 3 * 3 }, () => {
    seed = (Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d) + 0x9e3779b9) | 0
    return (seed >>> 8) / 8388608 - 1
  })
  const slopeAt = (x: number, y: number, z: number) =>
    ((z % UNITS) * UNITS + (y % UNITS)) * UNITS * 3 + (x % UNITS) * 3
  const fades = [0, 1, 2, 3].map((i) => {
    const f = i / SAMPLES
    return f * f * f * (f * (f * 6 - 15) + 10)
  })

  const out = new Float32Array(VOLUME_SIZE ** 3)
  let o = 0
  for (let z = 0; z < VOLUME_SIZE; z++)
    for (let y = 0; y < VOLUME_SIZE; y++)
      for (let x = 0; x < VOLUME_SIZE; x++) {
        const [fx, fy, fz] = [(x & 3) / SAMPLES, (y & 3) / SAMPLES, (z & 3) / SAMPLES]
        const [wx, wy, wz] = [fades[x & 3], fades[y & 3], fades[z & 3]]
        let sum = 0
        for (let corner = 0; corner < 8; corner++) {
          const a = corner & 1
          const b = (corner >> 1) & 1
          const c = corner >> 2
          const g = slopeAt((x >> 2) + a, (y >> 2) + b, (z >> 2) + c)
          const weight = (a ? wx : 1 - wx) * (b ? wy : 1 - wy) * (c ? wz : 1 - wz)
          sum += weight * (slopes[g] * (fx - a) + slopes[g + 1] * (fy - b) + slopes[g + 2] * (fz - c))
        }
        out[o++] = sum
      }
  return out
}
