import { BELL, chime } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** A small fire that catches. */
export const sound: PlaceSound = (k) => {
  const r = k.air('brown', 'lowpass', 520, 0.5, 0.1),
    h = k.air('pink', 'bandpass', 900, 0.7, 0.03)
  k.sway(r.f, 3.1, 90)
  k.sway(r.g, 1.7, 0.05)
  k.sway(h.g, 2.3, 0.02)
  let hot = 0.3
  k.every(0.02, 0.13, (t) => {
    if (Math.random() < hot)
      k.puff(t, {
        f: rnd(1400, 5200),
        q: 1.6,
        dur: rnd(0.012, 0.05),
        a: 0.001,
        v: rnd(0.15, 0.95) * hot,
        pan: rnd(-0.6, 0.6),
      })
  })
  k.every(0.9, 2.2, (t) =>
    k.puff(t, {
      kind: 'brown',
      type: 'lowpass',
      f: 420,
      f1: 900,
      dur: 0.7,
      a: 0.2,
      v: 0.32 * hot,
      pan: rnd(-0.3, 0.3),
    }),
  )
  let gold = 0,
    was = 1
  k.every(0.1, 0.28, (t) => {
    if (Math.random() < gold) chime(k, t, BELL[(Math.random() * 8) | 0] * 2, 0.05, rnd(-0.7, 0.7))
  })
  const warm = [262, 330, 392].map((f) => k.hum('sine', f, 0))
  k.move = (p) => {
    const x = Math.min(1, Math.max(0, (p - 0.26) / 0.24)),
      g = Math.min(1, Math.max(0, (p - 0.68) / 0.1))
    hot = (0.12 + 0.88 * x) * (1 - 0.75 * g)
    gold = g * 0.8
    k.set(r.g, 0.03 + 0.24 * hot, 0.2)
    k.set(h.g, 0.02 + 0.18 * hot, 0.2)
    for (const n of warm) k.set(n.g, 0.045 * g, 0.4)
    if (was < 0.67 && p >= 0.67 && p < 0.85) {
      const t = k.now + 0.02
      k.puff(t, { kind: 'brown', type: 'lowpass', f: 2400, f1: 200, dur: 1, a: 0.006, v: 0.9 })
      for (let i = 0; i < 9; i++)
        k.puff(t + i * 0.045, { f: rnd(900, 3800), q: 2, dur: 0.05, v: 0.5, pan: rnd(-0.7, 0.7) })
      ;[0, 2, 4, 5, 7, 7].forEach((n, i) => chime(k, t + 0.3 + i * 0.1, BELL[n], 0.09, (i - 2) * 0.25))
    }
    was = p
  }
}
