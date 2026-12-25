/** One of the five rocks: where it sleeps, where it stands in the wall, and where it rolls aside. */
interface Rock {
  asleep: number[]
  wall: number[]
  aside: number[]
  size: number
}

export const ROCKS: Record<'wide' | 'tall', Rock[]> = {
  wide: [
    { asleep: [2.7, -0.55, -2.6], wall: [1.45, 0.05, 0.1], aside: [2, -1.45, -0.3], size: 1.25 },
    { asleep: [-2.6, 1.9, -2.8], wall: [1, 2.05, -0.4], aside: [0.1, 2, -0.8], size: 0.95 },
    { asleep: [3.9, 1.9, -3.2], wall: [3.45, 1.2, -0.5], aside: [3.35, 1.75, -0.9], size: 1.15 },
    { asleep: [-0.1, -1.9, -1.8], wall: [3.35, -1.2, -0.3], aside: [4.3, -1.1, -1.2], size: 1.1 },
    { asleep: [0.6, 1, -3.6], wall: [1.05, -2, -0.2], aside: [-0.3, -2.05, -0.8], size: 0.9 },
  ],
  tall: [
    { asleep: [1.1, 0.9, -1.6], wall: [0.35, 1.05, 0.1], aside: [1.75, 0.75, -0.5], size: 1.15 },
    { asleep: [-1.5, 2.6, -1.4], wall: [-1.4, 2.15, -0.3], aside: [-1.75, 2.5, -0.6], size: 0.95 },
    { asleep: [1.3, 3.3, -2.2], wall: [1.15, 2.95, -0.4], aside: [1.2, 3.6, -0.9], size: 0.95 },
    { asleep: [1.7, -1.2, -1], wall: [1.75, -0.55, -0.2], aside: [2.2, -1.4, -0.6], size: 0.8 },
    { asleep: [-1.5, 0.3, -2.2], wall: [-1.35, 0.15, -0.2], aside: [-2, 0.35, -0.6], size: 0.78 },
  ],
}

const vec3 = (a: number[]) => `vec3(${a.map((x) => x.toFixed(3)).join()})`

/** Writes the positions into the drawing, so that both always agree. */
export function withRockSpots(glsl: string) {
  const code = ROCKS.wide.map((wide, i) => {
    const tall = ROCKS.tall[i]
    const pick = (slot: number, part: 'asleep' | 'wall' | 'aside') =>
      `D[${slot}]=uB.w>.5?${vec3(tall[part])}:${vec3(wide[part])};`
    const size = `M4[${i}].w=uB.w>.5?${tall.size.toFixed(3)}:${wide.size.toFixed(3)};`
    return pick(20 + i, 'asleep') + pick(25 + i, 'wall') + pick(i, 'aside') + size
  })
  return glsl.replace('/*ROCK_SPOTS*/', code.join(''))
}
