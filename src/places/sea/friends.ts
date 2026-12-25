import type { Values } from '@/engine/render/types'
import type { Friend } from '@/places/types'

export const friends = ({ uT, uA, uB, uC }: Values): Friend[] => {
  const [nights, , , width] = uA as number[]
  const [whaleX] = uB as number[]
  const [jump] = uC as number[]
  /** the moon crosses the sky three times, -1 to 1 */
  const moon = ((nights * 2.9999) % 1) * 2 - 1
  return [
    { key: 'tide', label: 'The moon', spot: [moon * 13 * width, 5.6 - 4.6 * moon * moon, -19], radius: 2.6 },
    {
      key: 'whale',
      label: 'The whale',
      spot: [whaleX - 0.2, 0.3 + 0.2 * Math.sin((uT as number) * 0.8) + jump, -1.2],
      radius: 1.05,
    },
  ]
}
