import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Img from './Img'
import WhatsAppIcon from './WhatsAppIcon'
import { getType } from '../data/catalog'
import { whatsappLink } from '../lib/helpers'
import { useEnquiry } from './Enquiry'

// variant: 'listing' (default), 'arrival', 'featured'
export default function ProductCard({ product, variant = 'listing' }) {
  const { open } = useEnquiry()
  const type = getType(product.type)?.name
  const label = variant === 'featured' ? 'Featured' : variant === 'arrival' ? 'New Arrival' : product.isNew ? 'New Arrival' : product.isFeatured ? 'Featured' : null
  const hover = product.images[1]
  return (
    <article className="group flex flex-col">
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden" aria-label={product.name}>
        <Img src={product.images[0]} alt={product.name} w={700} sizes="(min-width:1024px) 25vw, 50vw" className="absolute inset-0" imgClassName="group-hover:scale-[1.04]" />
        {hover && <Img src={hover} alt="" w={700} sizes="(min-width:1024px) 25vw, 50vw" className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-md:hidden" />}
        {label && <span className={`absolute left-3 top-3 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${label === 'Featured' ? 'bg-brown text-[#E9DCC0]' : 'bg-ivory text-brown'}`}>{label}</span>}
      </Link>
      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="text-[12px] text-muted">{variant === 'featured' ? type : `${product.metal} · ${product.sku}`}</div>
        <h3 className="mt-1 font-display text-[17px] leading-snug sm:text-[19px]"><Link to={`/product/${product.slug}`} className="hover:text-gold-deep">{product.name}</Link></h3>
        {variant === 'arrival' && <div className="mt-0.5 text-[12px] text-muted">{type}</div>}
        <div className="mt-auto pt-3.5">
          {variant === 'featured' ? (
            <button onClick={() => open(product)} className="flex h-11 w-full items-center justify-center border border-gold text-[13px] font-semibold tracking-wide text-brown transition-colors hover:bg-gold hover:text-ivory">Enquire Now</button>
          ) : variant === 'arrival' ? (
            <Link to={`/product/${product.slug}`} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-deep hover:gap-2.5 transition-all">View Details <ArrowRight size={14} /></Link>
          ) : (
            <div className="flex gap-2">
              <Link to={`/product/${product.slug}`} className="flex h-11 flex-1 items-center justify-center border border-brown text-[13px] font-semibold text-brown transition-colors hover:bg-brown hover:text-ivory">View Details</Link>
              <a href={whatsappLink(product)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${product.name} on WhatsApp`} className="flex h-11 w-11 shrink-0 items-center justify-center bg-brown text-ivory transition-colors hover:bg-[#1F7A4D]"><WhatsAppIcon size={18} /></a>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
