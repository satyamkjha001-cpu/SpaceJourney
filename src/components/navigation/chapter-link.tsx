import type { ComponentProps } from 'react'
import { useJourney } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'

interface ChapterLinkProps extends ComponentProps<'a'> {
  id: string
  /** runs just before the journey sets off */
  onLeave?: () => void
}

/** A link that flies to a chapter instead of jumping the page. */
export function ChapterLink({ id, onLeave, className, ...props }: ChapterLinkProps) {
  const { jump } = useJourney()

  return (
    <a
      href={`#${id}`}
      onClick={(event) => {
        event.preventDefault()
        onLeave?.()
        jump(id)
      }}
      className={cn('flex h-11 items-center rounded-lg', className)}
      {...props}
    />
  )
}
