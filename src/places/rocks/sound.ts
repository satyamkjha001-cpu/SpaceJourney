import { BELL } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** Snoring, grumbling, a wall slamming shut, then a way through. */
export const sound: PlaceSound = (k) => {
  const r = k.air('brown', 'lowpass', 170, 0.5, 0.3)
  k.sway(r.g, 0.17, 0.1)
  let mad = 0,
    roll = 0,
    p0 = 1,
    nap = true
  k.every(
    2.4,
    3.4,
    (t) => {
      if (nap) {
        k.puff(t, { kind: 'brown', type: 'bandpass', f: 180, f1: 330, q: 2, dur: 1.1, a: 0.5, v: 0.75 })
        k.note(t, 92, { f1: 118, dur: 1, a: 0.4, v: 0.1, type: 'triangle' })
        k.note(t + 1.25, 420, { f1: 250, dur: 0.5, a: 0.1, v: 0.035 })
      }
    },
    0.2,
  )
  k.every(0.35, 0.9, (t) => {
    if (Math.random() < mad) {
      const f = rnd(75, 120)
      k.note(t, f, {
        f1: f * 0.8,
        dur: 0.4,
        a: 0.03,
        v: 0.2,
        type: 'sawtooth',
        pan: rnd(-0.4, 0.6),
        to: grum,
      })
    }
  })
  const grum = k.filt('lowpass', 480, 2)
  grum.connect(k.bus)
  k.every(0.05, 0.13, (t) => {
    if (Math.random() < roll) {
      const f = rnd(110, 320),
        q = rnd(-0.6, 0.7)
      k.puff(t, { f: f * 5, q: 2, dur: 0.06, v: 0.22, pan: q })
      k.note(t, f * 1.4, { f1: f, dur: 0.12, a: 0.002, v: 0.08, pan: q })
    }
  })
  k.move = (p) => {
    const up = (a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)))
    nap = p < 0.31
    mad = up(0.32, 0.36) * (1 - up(0.55, 0.6))
    roll = (p > 0.33 && p < 0.46) || (p > 0.665 && p < 0.78) ? 0.8 : 0.06
    k.set(r.g, 0.3 + 0.3 * mad + (roll > 0.5 ? 0.15 : 0), 0.2)
    k.set(r.f, 170 + 130 * mad, 0.2)
    const t = k.now + 0.02
    if (p0 < 0.46 && p >= 0.46 && p < 0.55) {
      k.puff(t, { kind: 'brown', type: 'lowpass', f: 900, f1: 90, dur: 1.1, a: 0.004, v: 1 })
      k.note(t, 120, { f1: 48, dur: 0.6, a: 0.003, v: 0.4 })
    }
    if (p0 < 0.7 && p >= 0.7 && p < 0.8)
      [0, 2, 4].forEach((n, i) =>
        k.note(t + i * 0.16, BELL[n] / 4, { dur: 0.6, a: 0.04, v: 0.1, type: 'triangle' }),
      )
    p0 = p
  }
}
