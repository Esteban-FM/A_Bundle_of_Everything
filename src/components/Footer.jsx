import { Link } from 'react-router'
import { footer } from '../data/sitio'

export default function Footer({ className = '' }) {
  return (
    <footer
      className={`flex items-center justify-between px-8 pb-8 text-[9px] tracking-[0.08em] text-tinta uppercase ${className}`}
    >
      <div className="flex gap-4">
        <span>{footer.social}</span>
        <a href={footer.instagram.href} className="font-bold">
          {footer.instagram.label}
        </a>
      </div>
      <Link to={footer.privacidad.href} className="font-bold">
        {footer.privacidad.label}
      </Link>
    </footer>
  )
}
