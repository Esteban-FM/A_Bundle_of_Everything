import { useRef } from 'react'
import { gsap, useGSAP } from './lib/gsap'

export default function App() {
  const container = useRef(null)

  useGSAP(
    () => {
      gsap.from('.fade-in', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' })
    },
    { scope: container },
  )

  return (
    <main ref={container} className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-3 px-6">
      <h1 className="fade-in text-3xl font-bold">Proyecto listo</h1>
      <p className="fade-in text-neutral-600">React + Tailwind + GSAP, mobile-first.</p>
    </main>
  )
}
