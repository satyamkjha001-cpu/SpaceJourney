import type { Values } from '@/engine/render/types'
import { mix } from '@/engine/tools/math'
import type { Friend } from '@/places/types'

/** Six falling stars. Each fall starts somewhere new; the drawing works it out in the same way. */
export const friends = ({ uT, uA }: Values): Friend[] => {
  const [through] = uA as number[]
  return [0, 1, 2, 3, 4, 5].map((star) => {
    const falls = (uT as number) * (0.1 + 0.03 * star) + star * 0.37 + through * 0.5
    const n = Math.floor(falls)
    const down = falls - n
    const [a, b, c] = [
      n * 0.618 + star * 0.37,
      n * 0.414 + star * 0.71 + 0.2,
      n * 0.732 + star * 0.23 + 0.4,
    ].map((x) => x - Math.floor(x))
    return {
      key: `star${star}`,
      label: 'A falling star',
      spot: [mix(5.2 + a * 3, -6.4 + a * 3, down), mix(3.9, -1.9 + b, down), -1.5 - star * 0.9],
      radius: (0.26 + 0.22 * c) * 1.5,
    }
  })
}
