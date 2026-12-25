import { BELL, chime } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** It wakes, it pulls, it stops, it is glad. */
export const sound: PlaceSound = (k) => {
  const deep = k.vol(1),
    low: ReturnType<typeof k.hum>[] = []
  for (const f of [82, 83.4, 123.5]) low.push(k.hum('triangle', f, 0.05, deep))
  low.push(k.hum('sine', 247, 0.02, deep))
  const d = k.air('brown', 'bandpass', 210, 1.4, 0.3, deep),
    w = k.air('pink', 'bandpass', 420, 1.6, 0, deep)
  k.sway(d.f, 0.15, 90)
  k.sway(w.f, 2.7, 120)
  let pu = 0,
    joy = 0,
    p0 = 1
  k.every(
    3.2,
    5,
    (t) => {
      if (pu < 0.3 && !joy)
        for (let i = 0; i < 7; i++)
          k.note(t + i * 0.11, rnd(130, 210), { f1: rnd(90, 260), dur: 0.16, a: 0.03, v: 0.09, to: deep })
    },
    1,
  )
  k.every(0.35, 0.8, (t) => {
    if (Math.random() < pu)
      k.note(t, rnd(500, 900), { f1: 110, dur: 0.3, a: 0.02, v: 0.11, to: deep, pan: rnd(-0.7, 0.7) })
  })
  const warm = [196, 247, 294, 392].map((f) => k.hum('sine', f, 0))
  k.every(0.5, 1.1, (t) => {
    if (joy) chime(k, t, BELL[[0, 2, 4, 5, 7][(Math.random() * 5) | 0]], 0.04, rnd(-0.5, 0.5))
  })
  k.move = (p) => {
    const up = (a: number, b: number) => {
      const x = Math.min(1, Math.max(0, (p - a) / (b - a)))
      return x * x * (3 - 2 * x)
    }
    pu = up(0.28, 0.44) * (1 - up(0.5, 0.56))
    joy = p > 0.79 ? 1 : 0
    k.set(w.g, 0.55 * pu)
    k.set(w.s, 0.8 + pu * 1.1, 0.3)
    k.set(low[0].f, 82 + 26 * pu, 0.3)
    k.set(deep.gain, p > 0.5 ? 1 - 0.8 * up(0.5, 0.56) : 1, 0.12)
    for (const n of warm) k.set(n.g, 0.035 * up(0.78, 0.86), 0.5)
    const t = k.now + 0.02
    if (p0 < 0.515 && p >= 0.515 && p < 0.6) k.note(t, 300, { f1: 95, dur: 0.35, a: 0.01, v: 0.3 })
    if (p0 < 0.62 && p >= 0.62 && p < 0.7)
      k.note(t, 233, { f1: 175, dur: 1.3, a: 0.15, v: 0.12, type: 'triangle', vib: 5 })
    p0 = p
  }
}
