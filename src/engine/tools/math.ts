export const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x))

/** 0 before `from`, 1 after `to`, and a soft S-curve in between. */
export const ease = (from: number, to: number, x: number) => {
  const t = clamp((x - from) / (to - from))
  return t * t * (3 - 2 * t)
}

/** Rises between a and b, then falls between c and d. */
export const between = (a: number, b: number, c: number, d: number, x: number) =>
  ease(a, b, x) * (1 - ease(c, d, x))

/** `t` of the way from a to b. */
export const mix = (a: number, b: number, t: number) => a + (b - a) * t

export const mix3 = (a: number[], b: number[], t: number) => a.map((x, i) => mix(x, b[i], t))

export const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

export const cross = (a: number[], b: number[]) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]

export const normalize = (a: number[]) => {
  const length = Math.hypot(...a)
  return a.map((x) => x / length)
}
