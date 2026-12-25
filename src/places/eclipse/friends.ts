import type { Values } from '@/engine/render/types'
import { mix } from '@/engine/tools/math'
import type { Friend } from '@/places/types'

export const friends = ({ uA }: Values): Friend[] => {
  const [sunrise] = uA as number[]
  return [
    {
      key: 'sun',
      label: 'The sun',
      spot: [mix(0.5, 1.5, sunrise), mix(0.42, 1.05, sunrise), -2.6],
      radius: 1.5,
    },
    { key: 'moon', label: 'The moon', spot: [0, 0, 0], radius: 1 },
  ]
}
