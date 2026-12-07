// Punto único de registro de GSAP y sus plugins.
// Importar gsap/useGSAP desde aquí, no directo desde 'gsap'.
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export { gsap, useGSAP }
