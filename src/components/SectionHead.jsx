import { Link } from 'react-router-dom'

export default function SectionHead({ eyebrow, title, to, linkLabel, center = false, light = false }) {
  return (
    <div className={`mb-9 flex flex-wrap items-end gap-4 ${center ? 'flex-col items-center text-center' : 'justify-between'}`}>
      <div>
        {eyebrow && <div className={`eyebrow mb-3 ${light ? 'text-gold-light' : ''}`}>{eyebrow}</div>}
        <h2 className={`text-[34px] leading-tight sm:text-[44px] ${light ? 'text-ivory' : ''}`}>{title}</h2>
      </div>
      {to && <Link to={to} className={`link-underline ${light ? 'text-ivory' : 'text-brown'}`}>{linkLabel}</Link>}
    </div>
  )
}
