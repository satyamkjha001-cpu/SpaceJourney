import { BELL, bubble, chime } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** It hums, it swells, it bursts. */
export const sound: PlaceSound = (k) => {
  const h = k.hum('sine', 262, 0.05),
    s = k.air('white', 'bandpass', 3000, 2, 0.01)
  k.sway(h.g, 1.1, 0.02)
  let was = 1,
    after = 0
  k.every(0.05, 0.22, (t) => {
    if (Math.random() < after) {
      bubble(k, t, rnd(300, 1100), 0.09 * after, rnd(-0.8, 0.8))
      if (Math.random() < 0.4)
        k.puff(t, { f: rnd(1800, 4200), dur: 0.03, v: 0.12 * after, pan: rnd(-0.8, 0.8) })
    }
  })
  k.move = (p) => {
    h.f.setTargetAtTime(p < 0.28 ? 262 + p * 900 : 196, k.now, 0.1)
    s.g.setTargetAtTime(p < 0.28 ? 0.01 + p * 0.25 : 0.012, k.now, 0.1)
    after = p < 0.28 ? 0 : Math.max(0.12, 1 - (p - 0.28) * 1.5)
    if (was < 0.28 && p >= 0.28 && p < 0.6) {
      const t = k.now + 0.02
      k.puff(t, { kind: 'brown', type: 'lowpass', f: 1800, f1: 90, dur: 1.9, a: 0.01, v: 0.75 })
      k.note(t, 150, { f1: 48, dur: 0.9, a: 0.005, v: 0.35 })
      ;[0, 2, 4, 5, 7].forEach((n, i) => chime(k, t + 0.15 + i * 0.09, BELL[n], 0.06, (i - 2) * 0.3))
    }
    was = p
  }
}
