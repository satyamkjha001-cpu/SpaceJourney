/** Values at one moment along a path. */
export interface PathPoint {
  at: number
  values: number[]
}

/**
 * A curve through all points that never stops at one and never swings past it (a monotone cubic).
 * Returns the values at a moment, and how fast each is changing.
 */
export function smoothPath(points: PathPoint[]) {
  const count = points[0].values.length
  const steps = points.slice(1).map((point, i) => point.at - points[i].at)
  const slopes = steps.map((step, i) =>
    points[i].values.map((value, k) => (points[i + 1].values[k] - value) / step),
  )
  const tangents = points.map((_, i) =>
    Array.from({ length: count }, (_, k) => {
      const before = slopes[i - 1]?.[k]
      const after = slopes[i]?.[k]
      // level at both ends, and wherever the value turns round
      if (before === undefined || after === undefined || before * after <= 0) return 0
      const w1 = 2 * steps[i] + steps[i - 1]
      const w2 = steps[i] + 2 * steps[i - 1]
      return (w1 + w2) / (w1 / before + w2 / after)
    }),
  )

  return (at: number) => {
    let i = 0
    while (i < points.length - 2 && at > points[i + 1].at) i++
    const h = steps[i]
    const t = Math.min(1, Math.max(0, (at - points[i].at) / h))
    const values: number[] = []
    const speeds: number[] = []
    for (let k = 0; k < count; k++) {
      const [a, b] = [points[i].values[k], points[i + 1].values[k]]
      const [m, n] = [tangents[i][k] * h, tangents[i + 1][k] * h]
      const t2 = t * t
      const t3 = t2 * t
      values.push((2 * t3 - 3 * t2 + 1) * a + (t3 - 2 * t2 + t) * m + (3 * t2 - 2 * t3) * b + (t3 - t2) * n)
      speeds.push(((6 * t2 - 6 * t) * (a - b) + (3 * t2 - 4 * t + 1) * m + (3 * t2 - 2 * t) * n) / h)
    }
    return { values, speeds }
  }
}
