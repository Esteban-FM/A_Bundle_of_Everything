// Punto único de registro de GSAP y sus plugins.
// Importar gsap/useGSAP/ScrollTrigger desde aquí, no directo desde 'gsap'.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin)

// En móvil la barra del navegador cambia el alto al hacer scroll;
// esto evita que las animaciones "brinquen" por eso.
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, useGSAP, ScrollTrigger }
