import { makeMixer, type Heard, type Mixer } from '@/audio/mixer'

export interface Listening {
  heard: Heard[]
  join: number
  rocket: number
}

/** Turns the sound on and off. Browsers only allow sound after a click, so nothing is made before that. */
export class Soundtrack {
  private listen: () => Listening
  private playing: { context: AudioContext; mixer: Mixer; timer: number } | null = null

  constructor(listen: () => Listening) {
    this.listen = listen
  }

  get on() {
    return this.playing !== null
  }

  async turnOn() {
    const context = new AudioContext()
    const mixer = makeMixer(context)
    mixer.volume.value = 0
    mixer.volume.setTargetAtTime(1, context.currentTime, 0.6)
    this.playing = { context, mixer, timer: window.setInterval(this.update, 90) }
    await context.resume()
    this.update()
  }

  turnOff() {
    if (!this.playing) return
    const { context, mixer, timer } = this.playing
    this.playing = null
    clearInterval(timer)
    mixer.volume.setTargetAtTime(0, context.currentTime, 0.08)
    setTimeout(() => void context.close(), 500)
  }

  /** Quiet while the tab is hidden. */
  pause(hidden: boolean) {
    const context = this.playing?.context
    void (hidden ? context?.suspend() : context?.resume())
  }

  react(name: string) {
    this.playing?.mixer.react(name)
  }

  private update = () => {
    if (this.playing?.context.state !== 'running') return
    const { mixer } = this.playing
    const { heard, join, rocket } = this.listen()
    mixer.play(heard)
    mixer.join(join)
    mixer.rocket(rocket)
  }
}
