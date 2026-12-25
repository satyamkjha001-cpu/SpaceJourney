import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// The one place where GSAP is set up. Import it from here, never from 'gsap'.
gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin)
gsap.defaults({ ease: 'power2.out', overwrite: 'auto' })
// Phones hide their address bar while scrolling; that must not move the story.
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, useGSAP }
