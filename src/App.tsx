import { Story } from '@/components/story/story'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

export default function App() {
  const still = useReducedMotion()
  // The key starts the story afresh if the visitor changes the setting while reading.
  return <Story key={still ? 'still' : 'moving'} still={still} />
}
