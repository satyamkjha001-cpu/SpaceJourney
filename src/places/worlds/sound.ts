import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** Three rooms side by side; you hear the nearest world. */
export const sound: PlaceSound = (k) => {
  const ice = k.vol(0),
    storm = k.vol(0),
    lava = k.vol(0),
    roar = k.filt('lowpass', 900, 1.2)
  roar.connect(storm)
  k.hum('sine', 294, 0.05, ice)
  k.hum('sine', 295.6, 0.05, ice)
  k.hum('sine', 441, 0.025, ice)
  k.every(1.4, 3.6, (t) => {
    k.note(t, rnd(1500, 2600), { f1: 420, dur: 0.35, a: 0.002, v: 0.06, to: ice, pan: rnd(-0.6, 0.6) })
    k.puff(t, { f: 3200, q: 2, dur: 0.05, v: 0.1, to: ice })
  })
  const w = k.air('pink', 'bandpass', 480, 0.8, 0.5, storm)
  k.sway(w.f, 0.23, 230)
  k.sway(w.g, 0.37, 0.2)
  k.every(3.5, 7, (t) =>
    k.puff(t, {
      kind: 'brown',
      type: 'lowpass',
      f: 380,
      f1: 110,
      dur: 2.4,
      a: 0.06,
      v: 0.9,
      to: storm,
      pan: rnd(-0.6, 0.6),
    }),
  )
  k.air('brown', 'lowpass', 260, 0.5, 0.4, lava)
  let L = 0
  k.every(0.1, 0.42, (t) => {
    if (Math.random() < L)
      k.note(t, rnd(120, 330), {
        f1: rnd(420, 640),
        dur: 0.13,
        a: 0.01,
        v: 0.16,
        to: lava,
        pan: rnd(-0.5, 0.5),
      })
  })
  k.every(1.8, 4, (t) =>
    k.puff(t, { kind: 'brown', type: 'lowpass', f: 1100, f1: 200, dur: 0.9, a: 0.03, v: 0.7, to: lava }),
  )
  let p0 = 1
  const cue = (p: number, a: number, w = 0.12) => p0 < a && p >= a && p < a + w,
    hello = (t: number, v: number, pan: number) => {
      k.note(t, 784, { f1: 988, dur: 0.3, a: 0.02, v, type: 'triangle', pan })
      k.note(t + 0.26, 988, { f1: 880, dur: 0.55, a: 0.02, v, type: 'triangle', pan })
    }
  let act = [false, false, false]
  k.every(0.09, 0.14, (t) => {
    if (act[0]) k.puff(t, { f: 2700 + Math.random() * 500, q: 5, dur: 0.02, a: 0.001, v: 0.35, to: ice })
  })
  k.every(1.3, 1.9, (t) => {
    if (act[2]) {
      k.puff(t, { kind: 'pink', f: 1900, f1: 2600, q: 2.5, dur: 0.3, a: 0.08, v: 0.5, to: lava })
      k.puff(t + 0.38, { kind: 'pink', f: 2300, f1: 1500, q: 2.5, dur: 0.42, a: 0.1, v: 0.5, to: lava })
    }
  })
  k.move = (p) => {
    act = [p > 0.17 && p < 0.38, false, p > 0.7]
    const t = k.now + 0.02
    if (cue(p, 0.19)) hello(t, 0.07, 0)
    if (cue(p, 0.48)) hello(t, 0.025, 0.3)
    if (cue(p, 0.76)) {
      hello(t, 0.06, 0.3)
      k.note(t + 0.95, 900, { f1: 260, dur: 0.25, a: 0.005, v: 0.14 })
      k.puff(t + 1.05, { kind: 'white', f: 900, f1: 400, dur: 0.5, a: 0.01, v: 0.3 })
    }
    if (cue(p, 0.445)) {
      for (const [f, v] of [
        [118, 0.2],
        [177, 0.1],
        [121, 0.16],
      ])
        k.note(t, f, { f1: f * 0.62, dur: 1.5, a: 0.1, v, type: 'sawtooth', to: roar, vib: 6 })
      k.puff(t, { kind: 'brown', type: 'lowpass', f: 1300, f1: 220, dur: 1.7, a: 0.08, v: 1, to: storm })
    }
    p0 = p
    const x = Math.min(2, Math.max(0, ((p - 0.2) / 0.6) * 2)),
      g = (i: number) => Math.max(0, 1 - Math.abs(x - i) * 1.25)
    L = g(2)
    ;[ice, storm, lava].forEach((n, i) => n.gain.setTargetAtTime(g(i), k.now, 0.25))
  }
}
