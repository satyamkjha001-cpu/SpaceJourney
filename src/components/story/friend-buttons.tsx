import { FRIEND_BUTTONS } from '@/engine/friends'
import { useJourney, useJourneyState } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'

/** Unseen round buttons that follow the characters of a place, so that you can tap them. */
export function FriendButtons({ id }: { id: string }) {
  const { elements, meet } = useJourney()
  const visiting = useJourneyState('visiting')

  return FRIEND_BUTTONS[id].map(({ key, label }, index) => (
    <button
      key={key}
      ref={elements.itemRef(id, 'friends', index)}
      type="button"
      aria-label={label}
      data-friend={key}
      onClick={() => meet(key, index)}
      className={cn(
        'absolute top-0 left-0 hidden cursor-pointer rounded-full [-webkit-tap-highlight-color:transparent]',
        visiting && 'hidden!',
      )}
    />
  ))
}
