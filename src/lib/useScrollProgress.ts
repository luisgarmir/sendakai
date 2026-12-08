import { useEffect, type RefObject } from 'react'

/**
 * Escribe en la variable CSS --progress (0 a 1) cuánto del elemento ya cruzó
 * el centro de la pantalla. Con movimiento reducido se queda completo.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const update = () => {
      const { top, height } = el.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - top) / height))
      el.style.setProperty('--progress', String(progress))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ref])
}
