import type { ReactNode } from 'react'
import { Link, type To } from 'react-router'

interface ButtonLinkProps {
  children: ReactNode
  /** Ruta interna */
  to?: To
  /** Enlace externo: mailto, tel, https */
  href?: string
  variant?: 'primary' | 'ghost'
  onClick?: () => void
}

export function ButtonLink({ children, to, href, variant = 'primary', onClick }: ButtonLinkProps) {
  const className = `button button--${variant}`

  return to ? (
    <Link className={className} to={to} onClick={onClick}>{children}</Link>
  ) : (
    <a className={className} href={href} onClick={onClick}>{children}</a>
  )
}
