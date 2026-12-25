import type { PlaceSound } from '@/places/types'

/** The moon, breathing in its sleep. */
export const sound: PlaceSound = (k) => {
  for (const [f, v] of [
    [131, 0.05],
    [196, 0.04],
    [247, 0.02],
  ])
    k.hum('sine', f, v)
  const b = k.air('pink', 'lowpass', 520, 0.5, 0.09)
  k.sway(b.g, 0.21, 0.085)
  k.sway(b.f, 0.21, 260)
  k.every(6, 9, (t) => k.note(t, 330, { f1: 294, dur: 1.4, a: 0.3, v: 0.03 }), 3)
}
