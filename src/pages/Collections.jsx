import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import Img from '../components/Img'
import { collections, products } from '../data/catalog'
import { useSeo } from '../lib/helpers'

export default function Collections() {
  useSeo({ title: 'Collections', description: 'Curated jewellery collections at Bagul Sonar — Royal Heritage, Wedding, Contemporary, Festive and Everyday Elegance.' })
  return (
    <>
      <section className="border-b border-line bg-ivory">
        <div className="container-x py-12 sm:py-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Collections' }]} />
          <h1 className="mt-5 text-[42px] sm:text-[56px]">Collections</h1>
          <p className="mt-3 max-w-xl text-[16px] text-muted">Curated edits for every chapter — from the wedding day to everyday.</p>
        </div>
      </section>
      <section className="container-x grid gap-6 py-14 sm:grid-cols-2 lg:py-20">
        {collections.map((c, i) => {
          const n = products.filter((p) => p.collections.includes(c.slug)).length
          return (
            <Link key={c.slug} to={`/collections/${c.slug}`} className={`group relative block min-h-[380px] overflow-hidden ${i === 0 ? 'sm:col-span-2 sm:min-h-[520px]' : ''}`}>
              <Img src={c.image} alt={c.name} w={i === 0 ? 1600 : 900} sizes={i === 0 ? '100vw' : '(min-width:640px) 50vw, 100vw'} className="absolute inset-0" imgClassName="group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-ivory sm:p-10">
                <div className="text-[12px] uppercase tracking-[0.22em] text-gold-light">{n} designs</div>
                <h2 className={`mt-2 text-ivory ${i === 0 ? 'text-[40px] sm:text-[54px]' : 'text-[32px]'}`}>{c.name}</h2>
                <p className="mt-2 max-w-md text-[15px] text-[#EDE4D6]">{c.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-gold-light transition-all group-hover:gap-2.5">Explore <ArrowRight size={15} /></span>
              </div>
            </Link>
          )
        })}
      </section>
    </>
  )
}
