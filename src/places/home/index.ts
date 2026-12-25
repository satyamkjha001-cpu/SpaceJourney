import type { Place } from '@/places/types'
import { camera } from './camera'
import { rocket } from './rocket'
import { sound } from './sound'
import { story } from './story'

export const home: Place = {
  id: 'home',
  length: 3,
  story,
  rocket,
  camera,
  drawing: { kind: 'same', as: 'hill' },
  sound,
  loudness: 1.14,
}
