import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { site } from '../config/site'
import { categories, collections, types } from '../data/catalog'
import { whatsappLink } from '../lib/helpers'
import Img from './Img'
import WhatsAppIcon from './WhatsAppIcon'

const navCls = ({ isActive }) =>
  `relative py-2 text-[14px] font-medium transition-colors hover:text-gold-deep ${isActive ? 'text-gold-deep after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold' : 'text-brown'}`

export function Logo({ light = false }) {
  return (
    <Link to="/" className="flex flex-col leading-none" aria-label={`${site.name} home`}>
      <span className={`font-display text-[26px] font-medium tracking-[0.01em] sm:text-[28px] ${light ? 'text-ivory' : 'text-brown'}`}>{site.name}</span>
      <span className={`mt-1.5 text-[9.5px] uppercase tracking-[0.32em] ${light ? 'text-gold-light' : 'text-gold-deep'}`}>{site.tagline}</span>
    </Link>
  )
}

export default function Header() {
  const [mega, setMega] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  const closeTimer = useRef()

  useEffect(() => { setMega(false); setDrawer(false); setSearch(false) }, [loc.pathname, loc.search])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : '' }, [drawer])

  const openMega = () => { clearTimeout(closeTimer.current); setMega(true) }
  const closeMega = () => { closeTimer.current = setTimeout(() => setMega(false), 120) }

  return (
    <>
      <div className="bg-brown px-4 py-2.5 text-center text-[11px] uppercase tracking-[0.16em] text-[#E9DCC0] sm:text-[12px]">{site.announcement}</div>
      <header className={`sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-[0_6px_24px_-18px_rgba(48,39,31,.5)]' : ''}`}>
        <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <div className="flex items-center gap-3">
            <button onClick={() => setDrawer(true)} className="-ml-2 flex h-11 w-11 items-center justify-center text-brown lg:hidden" aria-label="Open menu"><Menu size={22} /></button>
            <Logo />
          </div>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            <NavLink to="/" end className={navCls}>Home</NavLink>
            <div className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
              <NavLink to="/jewellery" className={(s) => `${navCls(s)} flex items-center gap-1`} aria-haspopup="true" aria-expanded={mega} onFocus={openMega}>
                Jewellery <ChevronDown size={14} className={`transition-transform ${mega ? 'rotate-180' : ''}`} />
              </NavLink>
            </div>
            <NavLink to="/collections" className={navCls}>Collections</NavLink>
            <NavLink to="/jewellery/bridal" className={navCls}>Bridal</NavLink>
            <NavLink to="/about" className={navCls}>About Us</NavLink>
            <NavLink to="/contact" className={navCls}>Contact Us</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setSearch(true)} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-brown transition-colors hover:border-gold hover:text-gold-deep" aria-label="Search jewellery"><Search size={18} /></button>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="hidden h-11 items-center gap-2 rounded-full bg-brown px-5 text-[13px] font-medium text-ivory transition-colors hover:bg-night sm:flex"><WhatsAppIcon size={17} /> WhatsApp</a>
          </div>
        </div>

        {/* Mega menu */}
        <div onMouseEnter={openMega} onMouseLeave={closeMega}
          className={`absolute inset-x-0 top-full hidden border-b border-line bg-ivory transition-all duration-200 lg:block ${mega ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'}`}>
          <div className="container-x grid grid-cols-[1fr_1fr_1fr_1.3fr] gap-10 py-10">
            <div>
              <div className="eyebrow mb-4">Shop by category</div>
              <ul className="flex flex-col gap-2.5">{categories.map((c) => <li key={c.slug}><Link className="text-[15px] text-brown hover:text-gold-deep" to={`/jewellery/${c.slug}`}>{c.name}</Link></li>)}</ul>
            </div>
            <div>
              <div className="eyebrow mb-4">Shop by type</div>
              <ul className="grid grid-cols-1 gap-2.5">{types.map((t) => <li key={t.slug}><Link className="text-[15px] text-brown hover:text-gold-deep" to={`/jewellery?type=${t.slug}`}>{t.name}</Link></li>)}</ul>
            </div>
            <div>
              <div className="eyebrow mb-4">Collections</div>
              <ul className="flex flex-col gap-2.5">{collections.map((c) => <li key={c.slug}><Link className="text-[15px] text-brown hover:text-gold-deep" to={`/collections/${c.slug}`}>{c.name}</Link></li>)}</ul>
            </div>
            <Link to="/collections/royal-heritage" className="group relative block min-h-[260px]">
              <Img src={collections[0].image} alt="Royal Heritage collection" w={700} className="absolute inset-0" imgClassName="group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-ivory">
                <div className="text-[11px] uppercase tracking-[0.24em] text-gold-light">Featured collection</div>
                <div className="mt-1 font-display text-2xl">Royal Heritage</div>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-night/50 transition-opacity ${drawer ? 'opacity-100' : 'opacity-0'}`} onClick={() => setDrawer(false)} />
        <aside className={`absolute inset-y-0 left-0 flex w-[86%] max-w-[360px] flex-col bg-ivory transition-transform duration-300 ${drawer ? 'translate-x-0' : '-translate-x-full'}`} aria-label="Menu">
          <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
            <Logo />
            <button onClick={() => setDrawer(false)} className="flex h-11 w-11 items-center justify-center text-brown" aria-label="Close menu"><X size={22} /></button>
          </div>
          <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Mobile">
            {[['/', 'Home'], ['/jewellery', 'All Jewellery'], ['/collections', 'Collections'], ['/jewellery/bridal', 'Bridal'], ['/about', 'About Us'], ['/contact', 'Contact Us']].map(([to, l]) => (
              <NavLink key={to} to={to} end className={({ isActive }) => `flex min-h-[48px] items-center border-b border-line font-display text-xl ${isActive ? 'text-gold-deep' : 'text-brown'}`}>{l}</NavLink>
            ))}
            <div className="eyebrow mb-3 mt-7">Categories</div>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((c) => <Link key={c.slug} to={`/jewellery/${c.slug}`} className="flex min-h-[44px] items-center border border-line px-3 text-sm text-brown">{c.short}</Link>)}
            </div>
          </nav>
          <div className="border-t border-line p-5">
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn-dark w-full"><WhatsAppIcon /> Chat on WhatsApp</a>
          </div>
        </aside>
      </div>

      {search && <SearchOverlay onClose={() => setSearch(false)} />}
    </>
  )
}

function SearchOverlay({ onClose }) {
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const input = useRef(null)
  useEffect(() => {
    input.current?.focus()
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [onClose])
  const submit = (e) => { e.preventDefault(); if (q.trim()) nav(`/jewellery?q=${encodeURIComponent(q.trim())}`); onClose() }
  return (
    <div className="fixed inset-0 z-[55] bg-night/60 animate-fade-in" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Search" className="bg-ivory">
        <form onSubmit={submit} className="container-x flex h-[96px] items-center gap-4">
          <Search size={22} className="shrink-0 text-gold-deep" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, type or SKU — e.g. jhumka, ring, BS-NK-1024" className="h-12 min-w-0 flex-1 bg-transparent font-display text-xl text-brown placeholder:text-muted/70 focus:outline-none sm:text-2xl" aria-label="Search jewellery" />
          <button type="button" onClick={onClose} className="flex h-11 w-11 shrink-0 items-center justify-center text-brown" aria-label="Close search"><X size={22} /></button>
        </form>
        <div className="container-x flex flex-wrap gap-2 pb-6">
          {['Necklaces', 'Earrings', 'Rings', 'Bangles', 'Mangalsutra'].map((t) => (
            <Link key={t} to={`/jewellery?type=${t.toLowerCase()}`} onClick={onClose} className="rounded-full border border-line px-4 py-2 text-sm text-brown hover:border-gold">{t}</Link>
          ))}
        </div>
      </div>
    </div>
  )
}
