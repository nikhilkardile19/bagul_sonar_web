import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube } from 'lucide-react'
import { site } from '../config/site'
import { categories, collections } from '../data/catalog'
import { Logo } from './Header'

export default function Footer() {
  const h = 'mb-5 text-[12px] uppercase tracking-[0.2em] text-gold-light'
  const a = 'text-[14px] text-sand transition-colors hover:text-ivory'
  return (
    <footer className="bg-night pt-16 pb-8 text-sand sm:pt-20">
      <div className="container-x">
        <div className="grid gap-10 border-b border-[#4A3D30] pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed">Gold, silver and diamond jewellery for every celebration — chosen with care and shown with personal attention.</p>
            <div className="mt-6 flex gap-2">
              {[[Instagram, 'Instagram', site.social.instagram], [Facebook, 'Facebook', site.social.facebook], [Youtube, 'YouTube', site.social.youtube]].map(([I, l, href]) => (
                <a key={l} href={href} aria-label={l} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#4A3D30] text-sand transition-colors hover:border-gold-light hover:text-ivory"><I size={17} /></a>
              ))}
            </div>
          </div>
          <div><div className={h}>Jewellery</div><ul className="flex flex-col gap-3">{categories.map((c) => <li key={c.slug}><Link className={a} to={`/jewellery/${c.slug}`}>{c.short}</Link></li>)}</ul></div>
          <div><div className={h}>Collections</div><ul className="flex flex-col gap-3">{collections.map((c) => <li key={c.slug}><Link className={a} to={`/collections/${c.slug}`}>{c.name}</Link></li>)}</ul></div>
          <div><div className={h}>Visit us</div>
            <ul className="flex flex-col gap-3 text-[14px]">
              <li>{site.address}</li><li>{site.phone}</li><li>{site.email}</li><li>{site.hours}</li>
              <li><Link className={a} to="/contact">Contact page →</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-[13px]">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <div className="flex gap-6"><Link className={a} to="/privacy-policy">Privacy Policy</Link><Link className={a} to="/terms">Terms &amp; Conditions</Link></div>
        </div>
      </div>
    </footer>
  )
}
