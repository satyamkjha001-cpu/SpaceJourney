import type { NoiseKind, Noises } from './noise'
import { rnd } from './random'

/** Short names, because sounds are written in long rows. Times are in seconds, pitches in hertz. */
export interface NoteOptions {
  /** the pitch it slides to */
  f1?: number
  dur?: number
  /** how long it takes to get loud */
  a?: number
  /** loudness */
  v?: number
  type?: OscillatorType
  /** -1 left, 1 right */
  pan?: number
  to?: AudioNode
  vib?: number
}

export interface PuffOptions {
  kind?: NoiseKind
  type?: BiquadFilterType
  f?: number
  f1?: number
  q?: number
  dur?: number
  a?: number
  v?: number
  pan?: number
  to?: AudioNode
}

interface Repeating {
  a: number
  b: number
  play: (t: number) => void
  t: number
}

/** One place's little orchestra. Everything started here stops with it. */
export class Band {
  readonly bus: GainNode
  /** set by a place whose sound follows the story; gets 0 to 1 through the place */
  move?: (p: number) => void
  /** when it went quiet, or 0 */
  quietSince = 0
  private echo: GainNode
  private context: AudioContext
  private noises: Noises
  private playing: AudioScheduledSourceNode[] = []
  private repeating: Repeating[] = []

  constructor(context: AudioContext, noises: Noises, master: AudioNode, room: AudioNode, gain = 0) {
    this.context = context
    this.noises = noises
    this.bus = this.vol(gain, master)
    this.echo = context.createGain()
    this.echo.gain.value = 0.35
    this.bus.connect(this.echo).connect(room)
  }

  get now() {
    return this.context.currentTime
  }

  /** Slides a setting to a new value. */
  set(param: AudioParam, value: number, speed = 0.12) {
    param.setTargetAtTime(value, this.now, speed)
  }

  filt(type: BiquadFilterType, f: number, q = 0.7) {
    const node = this.context.createBiquadFilter()
    node.type = type
    node.frequency.value = f
    node.Q.value = q
    return node
  }

  vol(v: number, to: AudioNode = this.bus) {
    const node = this.context.createGain()
    node.gain.value = v
    node.connect(to)
    return node
  }

  pan(x: number, to: AudioNode = this.bus) {
    const node = this.context.createStereoPanner()
    node.pan.value = x
    node.connect(to)
    return node
  }

  private side(pan: number, to: AudioNode) {
    return pan ? this.pan(pan, to) : to
  }

  /** Endless noise, not yet started. */
  noise(kind: NoiseKind) {
    const node = this.context.createBufferSource()
    node.buffer = this.noises[kind]
    node.loop = true
    return node
  }

  /** Wind, fire or water that never stops. */
  air(kind: NoiseKind, type: BiquadFilterType, f: number, q: number, v: number, to: AudioNode = this.bus) {
    const source = this.noise(kind)
    const filter = this.filt(type, f, q)
    const gain = this.vol(v, to)
    source.connect(filter).connect(gain)
    source.start(0, Math.random() * 4)
    this.playing.push(source)
    return { f: filter.frequency, g: gain.gain, s: source.playbackRate }
  }

  /** A tone that never stops. */
  hum(type: OscillatorType, f: number, v: number, to: AudioNode = this.bus) {
    const tone = this.context.createOscillator()
    const gain = this.vol(v, to)
    tone.type = type
    tone.frequency.value = f
    tone.connect(gain)
    tone.start()
    this.playing.push(tone)
    return { f: tone.frequency, g: gain.gain }
  }

  /** Rocks a setting gently up and down. */
  sway(param: AudioParam, rate: number, depth: number) {
    const tone = this.context.createOscillator()
    const gain = this.context.createGain()
    tone.frequency.value = rate
    gain.gain.value = depth
    tone.connect(gain).connect(param)
    tone.start()
    this.playing.push(tone)
  }

  /** Plays something again and again, a to b seconds apart. */
  every(a: number, b: number, play: (t: number) => void, first = Math.random() * a) {
    this.repeating.push({ a, b, play, t: this.now + first })
  }

  /** One note. */
  note(t: number, f: number, options: NoteOptions = {}) {
    const { f1 = f, dur = 0.8, a = 0.008, v = 0.1, type = 'sine', pan = 0, to = this.bus, vib = 0 } = options
    const tone = this.context.createOscillator()
    tone.type = type
    tone.frequency.setValueAtTime(f, t)
    if (f1 !== f) tone.frequency.exponentialRampToValueAtTime(f1, t + dur)
    if (vib) {
      const shake = this.context.createOscillator()
      const depth = this.context.createGain()
      shake.frequency.value = 5
      depth.gain.value = vib
      shake.connect(depth).connect(tone.frequency)
      shake.start(t)
      shake.stop(t + dur + 0.1)
    }
    tone.connect(this.swell(t, dur, a, v, 0.01)).connect(this.side(pan, to))
    tone.start(t)
    tone.stop(t + dur + 0.1)
  }

  /** One breath of noise: a splash, a crackle, a snore. */
  puff(t: number, options: PuffOptions = {}) {
    const {
      kind = 'white',
      type = 'bandpass',
      f = 1000,
      f1 = f,
      q = 0.8,
      dur = 0.2,
      a = 0.004,
      v = 0.1,
      pan = 0,
      to = this.bus,
    } = options
    const source = this.noise(kind)
    const filter = this.filt(type, f, q)
    filter.frequency.setValueAtTime(f, t)
    if (f1 !== f) filter.frequency.exponentialRampToValueAtTime(f1, t + dur)
    source
      .connect(filter)
      .connect(this.swell(t, dur, a, v, 0.004))
      .connect(this.side(pan, to))
    source.start(t, Math.random() * 4)
    source.stop(t + dur + 0.1)
  }

  /** Loud after `a` seconds, then fading away. */
  private swell(t: number, dur: number, a: number, v: number, shortest: number) {
    const gain = this.context.createGain()
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(v, t + a)
    gain.gain.setTargetAtTime(0, t + a, Math.max(shortest, (dur - a) / 4))
    return gain
  }

  /** A gain that `play` shapes itself, for sounds with their own rise and fall. */
  shaped(pan: number) {
    const gain = this.context.createGain()
    gain.connect(this.pan(pan))
    return gain
  }

  /** Plans the next moment of everything that repeats. */
  tick() {
    const { now } = this
    for (const it of this.repeating) {
      while (it.t < now + 0.3) {
        const t = Math.max(it.t, now)
        it.play(t)
        it.t = t + rnd(it.a, it.b)
      }
    }
  }

  stop() {
    for (const source of this.playing) source.stop()
    this.bus.disconnect()
    this.echo.disconnect()
  }
}
