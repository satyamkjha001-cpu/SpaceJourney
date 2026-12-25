import { useRef } from 'react'
import { gsap, useGSAP } from '@/animations/gsap'
import { openIris } from '@/animations/iris'
import { Progress } from '@/components/ui/progress'
import { useJourneyState } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'

/** Shown while the 3D gets ready. Then a circle opens on the first scene, as in an old cartoon. */
export function LoadingScreen() {
  const screen = useRef<HTMLDivElement>(null)
  const progress = useJourneyState('progress')
  const lit = useJourneyState('lit')

  useGSAP(
    () => {
      if (!lit || !screen.current) return
      gsap.to('[data-loading]', { opacity: 0, y: -10, duration: 0.25 })
      openIris(screen.current).delay(0.2)
    },
    { dependencies: [lit], scope: screen },
  )

  return (
    <div
      ref={screen}
      id="loading"
      role="status"
      className={cn(
        'iris fixed inset-0 z-6 grid place-content-center bg-background',
        lit && 'pointer-events-none',
      )}
    >
      <div data-loading="" className="grid justify-items-center gap-3.5">
        <Progress
          value={Math.max(3, progress * 100)}
          aria-label="Packing the rocket"
          className="w-45 **:data-[slot=progress-track]:h-3"
        />
        Packing the rocket
      </div>
    </div>
  )
}
