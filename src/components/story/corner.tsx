import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** The corner where all words live: always small, always in the same spot. */
export function Corner({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'night-shadow absolute bottom-23 left-(--gutter) phone:bottom-20 short:bottom-16',
        className,
      )}
      {...props}
    />
  )
}

export function CornerTitle({
  level: Tag = 'h2',
  className,
  ...props
}: ComponentProps<'h2'> & { level?: 'h1' | 'h2' }) {
  return (
    <Tag
      className={cn(
        'mb-1.5 text-[28px] leading-[1.15] font-semibold text-balance text-primary phone:text-2xl short:text-[22px]',
        className,
      )}
      {...props}
    />
  )
}
