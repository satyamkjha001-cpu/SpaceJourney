import type { Place } from '@/places/types'
import { camera } from './camera'
import { rocket } from './rocket'
import { sound } from './sound'
import { story } from './story'

export const away: Place = {
  id: 'away',
  length: 2,
  story,
  rocket,
  camera,
  drawing: { kind: 'same', as: 'hill' },
  sound,
  loudness: 0.83,
  next: { kind: 'clouds', direction: [1, 0.3], colour: [0.8, 0.55, 0.95] },
}
