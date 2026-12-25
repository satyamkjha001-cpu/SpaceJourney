import type { Band } from './band'
import { BELL, bubble, chime, song } from './instruments'
import { rnd } from './random'

/** What you hear when you tap a friend or a button. */
export const REACTIONS: Record<string, (fx: Band, t: number) => void> = {
  moon(fx, t) {
    ;[0, 1, 2, 3].forEach((i) =>
      fx.note(t + i * 0.13, 520 - i * 30, {
        f1: 640 - i * 30,
        dur: 0.11,
        a: 0.02,
        v: 0.13,
        type: 'triangle',
      }),
    )
  }, // a giggle
  sun(fx, t) {
    ;[0, 2, 4, 5, 7].forEach((n, i) => chime(fx, t + i * 0.06, BELL[n], 0.07, (i - 2) * 0.2))
    fx.puff(t, { kind: 'pink', f: 500, f1: 2200, dur: 0.9, a: 0.3, v: 0.14 })
  },
  star(fx, t) {
    ;[4, 5, 6, 7, 5, 7].forEach((n, i) => chime(fx, t + i * 0.07, BELL[n] * 2, 0.05, i % 2 ? 0.4 : -0.4))
  },
  whale(fx, t) {
    fx.puff(t, { f: 900, f1: 2600, dur: 0.7, a: 0.03, v: 0.4 })
    song(fx, t + 0.1, 0.16)
    const s = t + 1.55
    fx.puff(s, { kind: 'pink', type: 'lowpass', f: 3200, f1: 300, dur: 1.5, a: 0.01, v: 0.9 })
    for (let i = 0; i < 9; i++) bubble(fx, s + 0.2 + i * 0.09, rnd(400, 1000), 0.06, rnd(-0.6, 0.6))
  },
  shape(fx, t) {
    fx.note(t, 170, { f1: 520, dur: 0.3, a: 0.01, v: 0.22, vib: 40 })
    fx.note(t + 0.12, 340, { f1: 260, dur: 0.5, a: 0.02, v: 0.1, vib: 30 })
  },
  ice(fx, t) {
    ;[0, 0.09, 0.18, 0.27, 0.36].forEach((d, i) =>
      fx.puff(t + d, { f: 2600 + i * 120, q: 5, dur: 0.03, a: 0.001, v: 0.5 }),
    )
    chime(fx, t + 0.42, BELL[4] * 2, 0.06)
  },
  storm(fx, t) {
    fx.puff(t, { kind: 'brown', type: 'lowpass', f: 700, f1: 160, dur: 0.8, a: 0.03, v: 0.5 })
    ;[0, 0.16, 0.32].forEach((d, i) =>
      fx.note(t + d, 170 - i * 14, { f1: 120, dur: 0.15, a: 0.01, v: 0.2, type: 'triangle' }),
    )
  },
  lava(fx, t) {
    ;[0, 0.13, 0.26].forEach((d, i) =>
      fx.note(t + d, 260 + i * 70, { f1: 420 + i * 80, dur: 0.1, a: 0.01, v: 0.13 }),
    )
    fx.puff(t, { kind: 'pink', f: 1900, q: 2, dur: 0.35, a: 0.06, v: 0.25 })
  },
  world(fx, t) {
    chime(fx, t, BELL[2], 0.08)
    chime(fx, t + 0.1, BELL[5], 0.07)
  },
  hole(fx, t) {
    fx.puff(t, { kind: 'pink', f: 1800, f1: 260, q: 1.4, dur: 0.8, a: 0.25, v: 0.5 })
    fx.note(t + 0.78, 330, { f1: 95, dur: 0.22, a: 0.01, v: 0.34 })
    for (let i = 0; i < 9; i++)
      fx.note(t + 1.35 + i * 0.055, 150 - i * 4, {
        f1: 118 - i * 3,
        dur: 0.07,
        a: 0.008,
        v: 0.17,
        type: 'triangle',
      })
  }, // a gulp, then a small burp
  rock(fx, t) {
    ;[0, 0.14, 0.28].forEach((d, i) => {
      fx.note(t + d, 210 - i * 25, { f1: 130, dur: 0.13, a: 0.008, v: 0.22, type: 'triangle' })
      fx.puff(t + d, { f: 900 - i * 150, q: 2, dur: 0.05, v: 0.3 })
    })
  },
  ember(fx, t) {
    fx.puff(t, { f: 2600, q: 2, dur: 0.05, v: 0.3 })
    ;[0, 1, 2].forEach((i) =>
      fx.note(t + i * 0.12, 700 + i * 90, {
        f1: 900 + i * 90,
        dur: 0.1,
        a: 0.015,
        v: 0.12,
        type: 'triangle',
      }),
    )
  },
  comet(fx, t) {
    fx.puff(t, { kind: 'pink', f: 700, f1: 3600, q: 1.6, dur: 1.1, a: 0.3, v: 0.42 })
    ;[3, 4, 5, 6, 7].forEach((n, i) => chime(fx, t + 0.25 + i * 0.08, BELL[n] * 2, 0.05, (i - 2) * 0.3))
  },
  galaxy(fx, t) {
    for (let i = 0; i < 14; i++)
      chime(
        fx,
        t + i * 0.11,
        BELL[[0, 2, 4, 5, 7, 5, 4][i % 7]] * (i > 6 ? 2 : 1),
        0.045,
        Math.sin(i * 0.9) * 0.8,
      )
    fx.puff(t, { kind: 'pink', f: 600, f1: 2000, q: 2, dur: 1.8, a: 0.8, v: 0.16 })
  },
  lighthouse(fx, t) {
    for (const d of [0, 0.42])
      for (const [f, v] of [
        [220, 0.16],
        [330, 0.09],
        [440, 0.04],
      ])
        fx.note(t + d, f, { f1: f * 0.985, dur: d ? 0.9 : 0.32, a: 0.03, v, type: 'triangle' })
    ;[5, 7].forEach((n, i) => chime(fx, t + 1.2 + i * 0.12, BELL[n], 0.06))
  },
  call(fx, t) {
    ;[0, 2, 4, 7].forEach((n, i) => chime(fx, t + i * 0.15, BELL[n], 0.1))
    fx.puff(t, { kind: 'pink', f: 500, f1: 3000, q: 1, dur: 2, a: 1.2, v: 0.18 })
  },
  tide(fx, t) {
    REACTIONS.moon(fx, t)
  },
}
