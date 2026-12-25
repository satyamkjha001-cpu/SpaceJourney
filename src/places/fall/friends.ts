import type { Values } from '@/engine/render/types'
import type { Friend } from '@/places/types'

export const friends = ({ uB }: Values): Friend[] => {
  const [x, y] = uB as number[]
  return [{ key: 'ember', label: 'Ember', spot: [x, y, 0], radius: 1.15 }]
}
