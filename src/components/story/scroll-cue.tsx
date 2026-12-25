import { useRef } from 'react'
import { gsap, useGSAP } from '@/animations/gsap'

/** "Scroll to begin": bobs gently, and fades with the first bit of scrolling. */
export function ScrollCue() {
  const cue = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      gsap.to('[data-bob]', { y: 7, duration: 0.9, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.to(cue.current, {
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { start: 0, end: () => innerHeight * 0.3, scrub: true },
      })
    },
    { scope: cue },
  )

  return (
    <p
      ref={cue}
      className="night-shadow pointer-events-none absolute right-(--gutter) bottom-23 z-1 phone:top-19 phone:bottom-auto short:bottom-16"
    >
      <span data-bob="" className="inline-block">
        Scroll to begin
      </span>
    </p>
  )
}
