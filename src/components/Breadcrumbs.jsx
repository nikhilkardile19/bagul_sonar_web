import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items, light = false }) {
  const base = light ? 'text-sand hover:text-ivory' : 'text-muted hover:text-brown'
  return (
    <nav aria-label="Breadcrumb" className="text-[13px]">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={13} className={light ? 'text-sand/70' : 'text-muted/70'} aria-hidden />}
            {it.to ? <Link to={it.to} className={base}>{it.label}</Link> : <span aria-current="page" className={light ? 'text-gold-light' : 'text-brown'}>{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
