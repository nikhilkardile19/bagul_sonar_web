import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react'
import Img from '../components/Img'
import ProductCard from '../components/ProductCard'
import SectionHead from '../components/SectionHead'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { useEnquiry } from '../components/Enquiry'
import { categories, collections, featured, heroImages, newArrivals, occasions } from '../data/catalog'
import { site } from '../config/site'
import { useSeo, whatsappLink } from '../lib/helpers'

// Grid placement for the editorial discovery section (desktop only).
const discoveryLayout = {
  gold: 'lg:col-span-3 lg:row-span-2',
  bridal: 'lg:col-span-3',
  diamond: 'lg:col-span-3',
  silver: 'lg:col-span-2',
  'daily-wear': 'lg:col-span-2',
  traditional: 'lg:col-span-2',
}

const why = [
  ['Carefully Chosen Designs', 'Every piece in our showcase is selected for its finish, comfort and lasting appeal.'],
  ['Personal Attention', 'Talk to us in store or on WhatsApp. We take the time to understand what you are looking for.'],
  ['Traditional Craftsmanship', 'Designs rooted in Indian jewellery-making traditions, from temple work to kundan.'],
  ['Jewellery for Every Celebration', 'From bridal sets to everyday chains — something for every moment in your family.'],
]

export default function Home() {
  useSeo({ description: 'Bagul Sonar — gold, silver, diamond and bridal jewellery. Explore our collections and enquire on WhatsApp.', image: heroImages.main })
  const { open } = useEnquiry()
  const arrivals = newArrivals().slice(0, 4)
  const feat = featured().slice(0, 8)

  return (
    <>
      {/* Hero */}
      <section className="container-x grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pb-24">
        <div className="animate-fade-up">
          <div className="eyebrow flex items-center gap-3.5"><span className="h-px w-10 bg-gold" />Gold · Silver · Diamond</div>
          <h1 className="mt-6 text-[44px] leading-[1.04] sm:text-[60px] lg:text-[72px]">Jewellery That Celebrates <em className="text-gold">Your Story</em></h1>
          <p className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-muted sm:text-lg">Discover timeless gold, silver and diamond jewellery designed for your special moments.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/jewellery" className="btn-gold h-[52px]">Explore Jewellery <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn-outline h-[52px]">Contact Us</Link>
          </div>
        </div>
        <div className="relative grid grid-cols-[1.55fr_1fr] grid-rows-[260px_220px] gap-3 sm:grid-rows-[320px_260px] sm:gap-4">
          <Img src={heroImages.main} alt="Woman wearing traditional gold jewellery with a green sari" eager w={1000} sizes="(min-width:1024px) 34vw, 60vw" position="center 30%" className="row-span-2" />
          <Img src={heroImages.detail} alt="Rows of ornate gold jhumka earrings" eager w={600} sizes="(min-width:1024px) 20vw, 40vw" />
          <Link to="/collections/wedding" className="group flex flex-col justify-end gap-2 bg-brown p-5 sm:p-6">
            <span className="font-display text-xl leading-tight text-ivory sm:text-[22px]">Wedding Season Edit</span>
            <span className="flex items-center gap-1.5 text-[13px] tracking-wide text-gold-light group-hover:gap-2.5 transition-all">View collection <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>

      {/* Discovery */}
      <section className="container-x pb-20 lg:pb-28">
        <SectionHead eyebrow="Discover" title="Find your piece" to="/jewellery" linkLabel="All jewellery" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-6 lg:auto-rows-[230px]">
          {categories.map((c, i) => (
            <Link key={c.slug} to={`/jewellery/${c.slug}`} className={`group relative min-h-[220px] overflow-hidden sm:min-h-[260px] lg:min-h-0 ${discoveryLayout[c.slug]} ${i === 0 ? 'col-span-2 min-h-[340px]' : ''} ${c.slug === 'traditional' ? 'col-span-2' : ''}`}>
              <Img src={c.image} alt={c.name} w={i === 0 ? 1100 : 800} sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0" imgClassName="group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-6">
                <h3 className={`text-ivory ${i === 0 ? 'text-[28px] sm:text-[34px]' : 'text-[20px] sm:text-[24px]'}`}>{c.name}</h3>
                <p className={`mt-1.5 max-w-[340px] text-[13px] leading-snug text-[#EDE4D6] sm:text-[14px] ${i === 0 || c.slug === 'traditional' ? '' : 'max-sm:hidden'}`}>{c.description}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-light transition-all group-hover:gap-2.5">Explore <ArrowRight size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section className="border-y border-line bg-ivory py-20 lg:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <Link to={`/collections/${collections[0].slug}`} className="group relative block min-h-[440px] overflow-hidden lg:min-h-[600px]">
            <Img src={collections[0].image} alt={collections[0].name} w={1200} sizes="(min-width:1024px) 55vw, 100vw" className="absolute inset-0" imgClassName="group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-ivory sm:p-10">
              <div className="text-[12px] uppercase tracking-[0.24em] text-gold-light">Featured collection</div>
              <h2 className="mt-3 text-[40px] leading-none text-ivory sm:text-[52px]">{collections[0].name}</h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#EDE4D6]">{collections[0].description}</p>
              <span className="btn-outline-light mt-6 h-11">Explore collection</span>
            </div>
          </Link>
          <div className="flex flex-col">
            <div className="eyebrow">Collections</div>
            <h2 className="mb-6 mt-3 text-[34px] leading-tight sm:text-[42px]">Curated for every chapter</h2>
            {collections.slice(1).map((c) => (
              <Link key={c.slug} to={`/collections/${c.slug}`} className="group flex items-center gap-5 border-t border-line py-5">
                <Img src={c.image} alt={c.name} w={240} sizes="110px" className="h-[92px] w-[92px] shrink-0 sm:h-[104px] sm:w-[104px]" imgClassName="group-hover:scale-105" />
                <div className="min-w-0 flex-1">
                  <h3 className="text-[21px] group-hover:text-gold-deep">{c.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[13px] text-muted">{c.description}</p>
                </div>
                <ArrowRight size={20} className="shrink-0 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
            <Link to="/collections" className="link-underline mt-6 self-start text-brown">View all collections</Link>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="container-x py-20 lg:py-28">
        <SectionHead eyebrow="Just in" title="New Arrivals" to="/jewellery?sort=newest" linkLabel="View all new arrivals" />
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {arrivals.map((p) => <div key={p.slug} className="w-[68%] shrink-0 snap-start sm:w-auto"><ProductCard product={p} variant="arrival" /></div>)}
        </div>
      </section>

      {/* Featured */}
      <section className="border-t border-line bg-ivory py-20 lg:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Handpicked" title="Featured Jewellery" center />
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
            {feat.map((p) => <ProductCard key={p.slug} product={p} variant="featured" />)}
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section className="grid md:grid-cols-3" aria-label="Shop by occasion">
        {occasions.map((o) => (
          <Link key={o.slug} to={o.to} className="group relative block min-h-[420px] overflow-hidden md:min-h-[580px]">
            <Img src={o.image} alt={o.name} w={900} sizes="(min-width:768px) 33vw, 100vw" className="absolute inset-0" imgClassName="group-hover:scale-[1.04]" position="center 35%" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-ivory sm:p-10">
              <div className="text-[12px] uppercase tracking-[0.24em] text-gold-light">Occasion</div>
              <h2 className="mb-4 mt-2.5 text-[34px] text-ivory sm:text-[38px]">{o.name}</h2>
              <span className="border-b border-gold-light pb-0.5 text-sm">Shop {o.label.toLowerCase()}</span>
            </div>
          </Link>
        ))}
      </section>

      {/* Brand story */}
      <section className="container-x grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <Img src={heroImages.story} alt="Close-up of an intricate gold necklace" w={1000} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/5] max-h-[620px] w-full" />
        <div className="flex flex-col gap-6">
          <div className="eyebrow">Our story</div>
          <h2 className="text-[40px] leading-[1.08] sm:text-[52px]">Tradition, Crafted <em className="text-gold">Beautifully.</em></h2>
          <p className="text-[17px] leading-[1.75] text-muted">In Indian homes, jewellery marks the moments that matter — a wedding, a festival, a child’s first gift. At Bagul Sonar we choose every design with that in mind: honest craftsmanship, quality metal and pieces your family will keep.</p>
          <p className="text-[17px] leading-[1.75] text-muted">Visit us, take your time, and let us help you find something that feels like yours.</p>
          <Link to="/about" className="link-underline self-start text-brown">About Bagul Sonar</Link>
        </div>
      </section>

      {/* Why */}
      <section className="bg-brown py-20 text-[#E9E1D5] lg:py-24">
        <div className="container-x">
          <h2 className="mb-12 text-[34px] text-ivory sm:text-[40px]">Why choose Bagul Sonar</h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(([t, d], i) => (
              <div key={t} className="border-t border-[#6E5B45] pt-6">
                <span className="font-display text-[22px] italic text-gold-light">{['i.', 'ii.', 'iii.', 'iv.'][i]}</span>
                <h3 className="mb-2.5 mt-2 text-[22px] text-ivory">{t}</h3>
                <p className="text-[14px] leading-relaxed text-sand">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store */}
      <section className="container-x grid gap-10 py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:py-28">
        <div className="flex flex-col gap-6">
          <div className="eyebrow">Visit the store</div>
          <h2 className="text-[38px] leading-tight sm:text-[44px]">Come see it in person</h2>
          <ul className="flex flex-col gap-4 text-[15px]">
            <li className="flex gap-3.5"><MapPin size={20} className="mt-0.5 shrink-0 text-gold" /><span>{site.address}</span></li>
            <li className="flex gap-3.5"><Phone size={20} className="mt-0.5 shrink-0 text-gold" /><span>{site.phone}</span></li>
            <li className="flex gap-3.5"><Clock size={20} className="mt-0.5 shrink-0 text-gold" /><span>{site.hours}</span></li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn-dark"><WhatsAppIcon /> Chat on WhatsApp</a>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn-outline">Open in Google Maps</a>
          </div>
          <button onClick={() => open()} className="link-underline self-start text-brown">Or send us an enquiry</button>
        </div>
        <Img src={heroImages.store} alt="Jewellery display cases in a store" w={1100} sizes="(min-width:1024px) 55vw, 100vw" className="min-h-[320px] w-full lg:min-h-[420px]" />
      </section>
    </>
  )
}
