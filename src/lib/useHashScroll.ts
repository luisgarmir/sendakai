import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** React Router no desplaza a los anclajes (#seccion) por sí solo. */
export function useHashScroll() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, key])
}
