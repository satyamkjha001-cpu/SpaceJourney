import { Fragment } from 'react'

/** A line of text with every word in its own box, so that `animations/words.ts` can move them one by one. */
export function Words({ children }: { children: string }) {
  return children.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span data-word="" className="inline-block">
        {word}
      </span>
    </Fragment>
  ))
}
