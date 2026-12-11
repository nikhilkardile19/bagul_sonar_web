import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Expand, MessageSquareText, X } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import Img from '../components/Img'
import ProductCard from '../components/ProductCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { useEnquiry } from '../components/Enquiry'
import { getCategory, getProduct, getType, related } from '../data/catalog'
import { imgUrl, useSeo, whatsappLink } from '../lib/helpers'
import NotFound from './NotFound'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { open } = useEnquiry()

  const jsonLd = useMemo(() => product && {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: product.images.map((i) => imgUrl(i, 1200)),
    brand: { '@type': 'Brand', name: 'Bagul Sonar' },
    material: `${product.purity} ${product.metal}`,
  }, [product])
  useSeo({ title: product?.name, description: product?.short, image: product?.images[0], jsonLd })
  if (!product) return <NotFound />

  const category = getCategory(product.category)
  const type = getType(product.type)
  const specs = [
    ['Metal', product.metal], ['Purity', product.purity === '925' ? '925 Sterling Silver' : product.purity],
    ['Gross weight', product.grossWeight && `${product.grossWeight} g`], ['Net weight', product.netWeight && `${product.netWeight} g`],
    ['Stones', product.stones], ['Occasion', product.occasions.join(', ')], ['Type', type?.name], ['For', product.gender],
  ].filter(([, v]) => v)

  return (
    <>
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: category.short, to: `/jewellery/${category.slug}` }, { label: type.name, to: `/jewellery/${category.slug}/${type.slug}` }, { label: product.name }]} />
      </div>

      <section className="container-x grid gap-10 pb-20 pt-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-28">
        <Gallery key={product.slug} images={product.images} name={product.name} />

        <div className="flex flex-col gap-6 lg:sticky lg:top-[108px] lg:self-start">
          <div className="flex flex-wrap items-center gap-2.5">
            {product.isNew && <span className="bg-brown px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E9DCC0]">New Arrival</span>}
            {product.isFeatured && <span className="border border-gold px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-deep">Featured</span>}
            <span className="text-[13px] text-muted">{type.name} · SKU {product.sku}</span>
          </div>
          <h1 className="text-[36px] leading-[1.1] sm:text-[46px]">{product.name}</h1>
          <p className="text-[16px] leading-[1.75] text-muted">{product.description}</p>

          <dl className="grid grid-cols-2 border-t border-line">
            {specs.map(([k, v]) => (
              <div key={k} className="border-b border-line py-3.5 pr-4">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-muted">{k}</dt>
                <dd className="mt-1 text-[15px] text-brown">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="hidden gap-3 sm:flex">
            <button onClick={() => open(product)} className="btn-gold h-[54px] flex-1"><MessageSquareText size={18} /> Enquire Now</button>
            <a href={whatsappLink(product)} target="_blank" rel="noreferrer" className="btn h-[54px] flex-1 bg-[#1F7A4D] text-white hover:bg-[#186540]"><WhatsAppIcon /> WhatsApp Enquiry</a>
          </div>
          <p className="text-[13px] leading-relaxed text-muted">Prices depend on the day’s metal rate and final weight. Send an enquiry and we’ll share current pricing and availability.</p>
          <div className="border border-line bg-ivory p-4 text-[13px] leading-relaxed text-muted">
            <span className="font-medium text-brown">Visit to try it on.</span> Every design can be viewed in store — <Link to="/contact" className="underline hover:text-brown">find us here</Link>.
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ivory py-16 lg:py-20">
        <div className="container-x">
          <h2 className="mb-9 text-[32px] sm:text-[38px]">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related(product).map((p) => <ProductCard key={p.slug} product={p} variant="arrival" />)}
          </div>
        </div>
      </section>

      {/* Mobile sticky actions */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-ivory/95 p-3 backdrop-blur sm:hidden">
        <button onClick={() => open(product)} className="btn-gold h-12 flex-1 px-3">Enquire Now</button>
        <a href={whatsappLink(product)} target="_blank" rel="noreferrer" className="btn h-12 flex-1 bg-[#1F7A4D] px-3 text-white"><WhatsAppIcon /> WhatsApp</a>
      </div>
      <div className="h-[72px] sm:hidden" />
    </>
  )
}

function Gallery({ images, name }) {
  const [i, setI] = useState(0)
  const [full, setFull] = useState(false)
  const [zoom, setZoom] = useState(null)
  const strip = useRef(null)

  const go = (n) => setI((n + images.length) % images.length)
  const onScroll = () => { const el = strip.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)) }
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setZoom(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row lg:gap-4">
      {images.length > 1 && (
        <div className="hidden gap-3 lg:flex lg:flex-col">
          {images.map((src, n) => (
            <button key={src} onClick={() => setI(n)} aria-label={`Show image ${n + 1}`} aria-current={n === i} className={`h-[84px] w-[84px] overflow-hidden border-2 transition-colors ${n === i ? 'border-gold' : 'border-transparent hover:border-line'}`}>
              <Img src={src} alt="" w={200} sizes="84px" className="h-full w-full" />
            </button>
          ))}
        </div>
      )}

      {/* Desktop: hover zoom */}
      <div className="relative hidden aspect-square flex-1 cursor-zoom-in overflow-hidden bg-[#E6DAC6] lg:block"
        onMouseMove={onMove} onMouseLeave={() => setZoom(null)} onClick={() => setFull(true)}>
        <img src={imgUrl(images[i], 1400)} alt={`${name} – image ${i + 1}`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-200"
          style={zoom ? { transform: 'scale(2)', transformOrigin: zoom } : undefined} />
        <button onClick={(e) => { e.stopPropagation(); setFull(true) }} aria-label="View full screen" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-brown hover:bg-ivory"><Expand size={18} /></button>
        <span className="pointer-events-none absolute bottom-4 left-4 bg-ivory/90 px-2.5 py-1 text-[11px] text-brown">Hover to zoom · click for full screen</span>
      </div>

      {/* Mobile: swipe */}
      <div className="relative lg:hidden">
        <div ref={strip} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
          {images.map((src, n) => (
            <button key={src} onClick={() => { setI(n); setFull(true) }} className="aspect-square w-full shrink-0 snap-center" aria-label={`Open image ${n + 1} full screen`}>
              <Img src={src} alt={`${name} – image ${n + 1}`} w={900} eager={n === 0} className="h-full w-full" />
            </button>
          ))}
        </div>
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, n) => <span key={n} className={`h-1.5 rounded-full transition-all ${n === i ? 'w-5 bg-ivory' : 'w-1.5 bg-ivory/60'}`} />)}
          </div>
        )}
      </div>

      {full && <Lightbox images={images} name={name} index={i} onIndex={go} onClose={() => setFull(false)} />}
    </div>
  )
}

function Lightbox({ images, name, index, onIndex, onClose }) {
  const touch = useRef(null)
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const k = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onIndex(index + 1); if (e.key === 'ArrowLeft') onIndex(index - 1) }
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [index, onIndex, onClose])
  return (
    <div role="dialog" aria-modal="true" aria-label={`${name} images`} className="fixed inset-0 z-[65] flex items-center justify-center bg-night/95 animate-fade-in"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - (touch.current ?? 0); if (Math.abs(dx) > 50) onIndex(index + (dx < 0 ? 1 : -1)) }}>
      <img src={imgUrl(images[index], 2000)} alt={`${name} – image ${index + 1}`} className="max-h-[88vh] max-w-[92vw] object-contain" />
      <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center text-ivory hover:text-gold-light"><X size={26} /></button>
      {images.length > 1 && <>
        <button onClick={() => onIndex(index - 1)} aria-label="Previous image" className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory hover:text-gold-light sm:left-6"><ChevronLeft size={32} /></button>
        <button onClick={() => onIndex(index + 1)} aria-label="Next image" className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory hover:text-gold-light sm:right-6"><ChevronRight size={32} /></button>
        <div className="absolute bottom-6 text-sm text-sand">{index + 1} / {images.length}</div>
      </>}
    </div>
  )
}
