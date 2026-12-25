import { gsap } from '@/animations/gsap'
import { MOTION } from '@/animations/settings'
import { CHAPTERS, PLACES } from '@/places'
import { WORLDS } from '@/places/worlds/worlds'
import { Captions } from './captions'
import { Elements } from './elements'
import { Facts } from './facts'
import { FocusMemory } from './focus-memory'
import { followFriends } from './friends'
import { showPictures } from './pictures'
import { PointerInput } from './pointer-input'
import { rocketAt } from './rocket'
import { chapterAt, FIRST, progressIn, restingPoint, ROUTE, stopById, whereAt, type Now } from './route'
import { newScene } from './scene-state'
import { Soundtrack, type Listening } from './soundtrack'
import { Spinning } from './spinning'
import { Stage } from './stage'
import { Store } from './store'
import { onScreen } from './tools/camera'
import { clamp, ease } from './tools/math'
import { since } from './tools/reactions'
import { Travel } from './travel'
import { WorldVisit } from './world-visit'

/**
 * The conductor. It listens to the visitor, and on every frame tells the travel, captions, stage and sound what to do.
 * The work itself is in the files next to this one.
 */
export class Journey {
  readonly still: boolean
  readonly store: Store
  readonly elements = new Elements(PLACES.map((place) => place.id))
  readonly focus = new FocusMemory()
  readonly visit: WorldVisit
  readonly facts: Facts
  readonly pointer: PointerInput

  private now: Now = { here: FIRST, progress: 0 }
  private scene = newScene()
  private travel = new Travel(this.elements)
  private captions = new Captions(this.elements)
  private stage = new Stage(this.scene)
  private spinning = new Spinning(this.scene)
  private soundtrack = new Soundtrack(() => this.listening())
  private lastFrame = 0
  private homeTime = 0
  private shape = 0
  private hello: gsap.core.Tween | null = null

  constructor(still: boolean) {
    this.still = still
    this.store = new Store({
      mode: still ? 'still' : 'loading',
      progress: 0,
      lit: still,
      chapter: CHAPTERS[0].id,
      visiting: false,
      world: 0,
      fact: null,
      sound: false,
    })
    const { store, scene, travel, focus, now, spinning } = this
    const react = (sound: string) => this.soundtrack.react(sound)
    const visit = new WorldVisit({ scene, store, travel, focus, now, react })
    this.visit = visit
    this.facts = new Facts({ store, focus, visit, react })
    this.pointer = new PointerInput({ scene, travel, spinning, visit, now, onTap: this.tap })
  }

  // ---- starting and stopping

  /** Starts the trip. Returns a function that stops it and cleans up. */
  start = () => {
    const listeners = new AbortController()
    const { signal } = listeners
    // Waiting one turn means React's development double-mount never builds the 3D twice.
    const begin = window.setTimeout(() => {
      addEventListener('keydown', this.onKeyDown, { signal })
      addEventListener('scroll', this.facts.onScroll, { signal, passive: true })
      document.addEventListener('visibilitychange', () => this.soundtrack.pause(document.hidden), { signal })
      if (this.still) return
      this.pointer.listen(signal)
      addEventListener('resize', () => this.travel.resize(), { signal })
      this.travel.start()
      this.loadStage()
      this.lastFrame = performance.now()
      gsap.ticker.add(this.tick)
    })

    return () => {
      clearTimeout(begin)
      listeners.abort()
      gsap.ticker.remove(this.tick)
      gsap.killTweensOf(this.scene)
      this.captions.stopAll()
      this.travel.stop()
      this.stage.destroy()
      this.turnSoundOff()
    }
  }

  private loadStage() {
    this.store.set({ mode: 'loading', progress: 0, lit: false })
    this.stage.load(this.elements.canvasHolder, {
      onProgress: (progress) => this.store.set({ progress }),
      onReady: () => this.store.set({ mode: 'live', lit: true }),
      onLost: () => {
        followFriends(this.elements, null, {}, 0, 0)
        this.store.set({ mode: 'flat', lit: true })
      },
    })
  }

  // ---- every frame

  private tick = () => {
    const time = performance.now()
    const ms = time - this.lastFrame
    this.lastFrame = time
    if (document.hidden) return
    const seconds = Math.min(ms, 60) / 1000
    const { scene, travel, store, now } = this
    scene.time += seconds
    scene.tall = travel.tall
    scene.look = [scene.mx, -scene.my]
    travel.tick(seconds)

    const where = whereAt(travel.y)
    now.here = where.here
    now.progress = progressIn(where.here, travel.y)
    this.visit.tick()
    if (this.hello && now.here.id !== 'home') this.endHello()
    this.spinning.tick(seconds, this.pointer.dragging && now.here.id === 'worlds' ? this.visit.nearest : null)
    if (!this.pointer.dragging && now.here.id !== 'blob') scene.turn = [0, 0]
    this.waveGoodbye(seconds)

    const { lit, mode, chapter } = store.get()
    if (lit && !this.hello) this.captions.update(travel.y)
    const chapterNow = chapterAt(travel.y)
    if (chapterNow !== chapter) store.set({ chapter: chapterNow })

    if (mode !== 'live') return showPictures(this.elements, where)
    const camera = this.stage.draw(where, travel.y, travel.width, travel.height, this.rocket(), ms)
    // If the 3D stopped while drawing, pictures take over and the friends' buttons stay hidden.
    if (store.get().mode !== 'live') return
    followFriends(this.elements, where.join > 0 ? null : where.stop, camera, travel.width, travel.height)
  }

  private rocket() {
    const { travel, scene, now } = this
    return rocketAt({
      y: travel.y,
      scrollSpeed: travel.speed,
      ratio: travel.width / travel.height,
      scene,
      ...now,
    })
  }

  /** At the end Pip turns round and waves, every seven seconds. */
  private waveGoodbye(seconds: number) {
    const atHome = this.now.here.id === 'home' && this.now.progress > 0.42
    this.homeTime = atHome ? this.homeTime + seconds : 0
    const beat = this.homeTime % 7
    this.scene.wave = ease(0.1, 0.7, beat) * (1 - ease(3.1, 3.8, beat))
  }

  // ---- things visitors can do

  /** Goes to a chapter. */
  jump = (id: string) => {
    this.facts.close(false)
    if (this.still) return this.elements.places[id].root?.scrollIntoView()
    this.visit.leave()
    this.travel.goTo(restingPoint(stopById(id)))
  }

  /** A friend answers a tap. Stars and rocks share one reaction; `index` says which of them it was. */
  meet = (key: string, index: number) => {
    const { scene } = this
    if (key === 'whale' && since(scene, key) < 1.7) return
    let name = key
    if (key.startsWith('star')) {
      name = 'star'
      scene.star = index
    } else if (key.startsWith('rock')) {
      name = 'rock'
      scene.rock = index
    }
    scene.hit[name] = scene.time
    this.soundtrack.react(name)
  }

  visitWorld = () => this.visit.start()

  leaveWorld = () => this.visit.leave(this.elements.places.worlds.actions?.querySelector('button'))

  reshape = () => {
    this.shape = (this.shape + 1) % 3
    gsap.to(this.scene, { shape: this.shape, ...MOTION.reshape })
    gsap.fromTo(this.scene, { poke: 1 }, { poke: 0, duration: 2.4, ease: 'power3.out' })
    this.soundtrack.react('shape')
  }

  /** The last button: Pip's hello goes round the sky, and the story begins again. */
  sayHello = () => {
    if (this.still) return scrollTo(0, 0)
    if (this.hello) return
    this.captions.hide()
    this.soundtrack.react('call')
    this.hello = gsap.to(this.scene, {
      back: 1,
      ...MOTION.hello,
      onComplete: () => {
        this.endHello()
        this.travel.moveTo(0)
      },
    })
  }

  private endHello() {
    this.hello?.kill()
    this.hello = null
    this.scene.back = 0
  }

  private onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return
    if (this.store.get().fact) this.facts.close(true)
    else this.leaveWorld()
  }

  /** A tap on the stage itself, not on a button. */
  private tap = (x: number, y: number) => {
    const { scene, travel, now } = this
    if (now.here.id === 'blob') return this.reshape()
    if (now.here.id !== 'worlds' || this.store.get().mode !== 'live') return
    const world = this.visit.nearest
    const [, camera] = this.stage.view(now.here, now.progress)
    const ball = onScreen(camera, WORLDS[world].spot, 1.4, travel.width, travel.height)
    if (Math.hypot(x - ball.x, y - ball.y) >= ball.radius) return
    scene.met = world
    scene.hit.world = scene.time
    this.soundtrack.react(WORLDS[world].tapSound)
  }

  // ---- sound

  toggleSound = async () => {
    if (this.soundtrack.on) return this.turnSoundOff()
    this.store.set({ sound: true })
    try {
      await this.soundtrack.turnOn()
    } catch (error) {
      console.warn(error)
      this.turnSoundOff()
    }
  }

  private turnSoundOff() {
    this.soundtrack.turnOff()
    if (this.store.get().sound) this.store.set({ sound: false })
  }

  /** What should be heard right now. Each place fades into the next as the picture does. */
  private listening(): Listening {
    if (this.still) {
      const page = this.elements.places[FIRST.id].root?.offsetHeight || innerHeight
      const { id } = ROUTE[clamp(Math.round(scrollY / page), 0, ROUTE.length - 1)]
      return { heard: [{ id, loudness: 1, progress: 0.5 }], join: 0, rocket: 0 }
    }
    const { y } = this.travel
    const { stop, next, join } = whereAt(y)
    const fade = (ease(0, 1, join) * Math.PI) / 2
    const visiting = stop.id === 'worlds' && this.visit.visiting
    const progress = visiting ? 0.2 + 0.3 * this.scene.world : progressIn(stop, y)
    const heard = [{ id: stop.id, loudness: Math.cos(fade), progress }]
    if (next && join > 0) heard.push({ id: next.id, loudness: Math.sin(fade), progress: progressIn(next, y) })
    const [, , size] = this.rocket().uP as number[]
    return { heard, join, rocket: clamp(size / 0.13) }
  }
}
