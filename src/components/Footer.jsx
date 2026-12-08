import { Link } from 'react-router'
import { footer } from '../data/sitio'

// En web, "Aviso de privacidad" se alinea a la mitad de la página, como en el diseño.
// Fuente: Archivo. "Social" en Light; Instagram y Aviso de privacidad en Medium.
export default function Footer({ className = '' }) {
  return (
    <footer
      className={`flex items-center justify-between px-8 pb-8 font-archivo text-[9px] tracking-[0.08em] text-tinta uppercase lg:grid lg:grid-cols-[calc(var(--d)*418)_1fr] lg:px-[calc(var(--d)*84)] lg:pb-[calc(var(--d)*38)] lg:text-[calc(var(--d)*11)] lg:text-cafe ${className}`}
    >
      <div className="flex gap-4 lg:gap-[calc(var(--d)*28)]">
        <span className="font-light">{footer.social}</span>
        {/* Se abre en otra pestaña para no sacar a la persona del sitio */}
        <a href={footer.instagram.href} target="_blank" rel="noopener noreferrer" className="font-medium transition-opacity hover:opacity-60">
          {footer.instagram.label}
        </a>
      </div>
      {/* Sin dirección todavía: se muestra como texto, sin llevar a ningún lado */}
      {footer.privacidad.href ? (
        <Link to={footer.privacidad.href} className="font-medium transition-opacity hover:opacity-60">
          {footer.privacidad.label}
        </Link>
      ) : (
        <span className="font-medium">{footer.privacidad.label}</span>
      )}
    </footer>
  )
}
