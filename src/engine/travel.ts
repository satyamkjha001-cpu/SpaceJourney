import { gsap, ScrollTrigger } from '@/animations/gsap'
import { closeIris, openIris } from '@/animations/iris'
import { MOTION } from '@/animations/settings'
import type { Elements } from './elements'
import { TRIP_LENGTH } from './route'
import { clamp } from './tools/math'

const rememberedPlace = () => clamp(Number(history.state?.place) || 0, 0, TRIP_LENGTH)

/** Turns scrolling into a smooth position along the trip. GSAP's ScrollTrigger does the smoothing. */
export class Travel {
  /** where we are, in screens */
  y = 0
  /** screens per second */
  speed = 0
  width = 0
  height = 0

  private elements: Elements
  private tween: gsap.core.Tween | null = null
  private lastY = 0

  constructor(elements: Elements) {
    this.elements = elements
  }

  get tall() {
    return this.width < this.height
  }

  start() {
    this.measure()
    const place = rememberedPlace()
    this.tween = gsap.fromTo(
      this,
      { y: 0 },
      {
        y: TRIP_LENGTH,
        ease: 'none',
        scrollTrigger: {
          trigger: this.elements.space,
          start: 0,
          end: () => TRIP_LENGTH * this.height,
          scrub: MOTION.scrollLag,
        },
      },
    )
    this.moveTo(place)
    ScrollTrigger.addEventListener('scrollEnd', this.remember)
  }

  /** Notes your place in the browser's history, so that reloading or coming back continues from there. */
  private remember = () => history.replaceState({ ...history.state, place: scrollY / this.height }, '')

  stop() {
    ScrollTrigger.removeEventListener('scrollEnd', this.remember)
    gsap.killTweensOf(window)
    this.tween?.scrollTrigger?.kill()
    this.tween?.kill()
    this.tween = null
  }

  private measure() {
    this.width = innerWidth
    this.height = innerHeight
    if (this.elements.space) this.elements.space.style.height = `${(TRIP_LENGTH + 1) * this.height}px`
  }

  /** Keeps your place in the story when the window changes. */
  resize() {
    const { y, width, height } = this
    // A phone hiding its address bar changes the height a little; that should not move the story.
    if (innerWidth === width && Math.abs(innerHeight - height) <= 120) return
    this.measure()
    ScrollTrigger.refresh()
    this.moveTo(y)
  }

  /** Is there at once, without the smoothing. */
  moveTo(y: number) {
    const trigger = this.tween?.scrollTrigger
    if (!trigger) return
    gsap.killTweensOf(window)
    trigger.scroll(y * this.height)
    ScrollTrigger.update()
    trigger.getTween()?.progress(1)
    this.tween?.progress(clamp(y / TRIP_LENGTH))
    this.lastY = this.y
  }

  /** A smooth scroll when the place is near; a cartoon iris when it is far. */
  goTo(y: number) {
    const distance = Math.abs(y - this.y)
    if (distance < 2) {
      gsap.to(window, {
        scrollTo: { y: y * this.height, autoKill: true },
        duration: clamp(distance * 0.7, 0.6, 1.4),
        ease: 'power2.inOut',
      })
      return
    }
    const { iris } = this.elements
    if (!iris) return this.moveTo(y)
    closeIris(iris).then(() => {
      if (!this.tween) return
      this.moveTo(y)
      openIris(iris)
    })
  }

  /** Call once per frame. */
  tick(seconds: number) {
    const now = seconds > 0 ? (this.y - this.lastY) / seconds : 0
    this.speed += (now - this.speed) * (1 - Math.exp(-seconds * 8))
    this.lastY = this.y
  }
}
