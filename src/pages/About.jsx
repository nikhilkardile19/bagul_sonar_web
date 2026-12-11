import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import Img from '../components/Img'
import { heroImages } from '../data/catalog'
import { useSeo } from '../lib/helpers'

const values = [
  ['Carefully chosen designs', 'We pick each piece for its finish, comfort and how it will feel to wear for years.'],
  ['Personal attention', 'Whether in store or on WhatsApp, we take the time to listen and help you choose.'],
  ['Rooted in tradition', 'From temple and kundan work to light daily wear, our designs celebrate Indian craft.'],
]

export default function About() {
  useSeo({ title: 'About Us', description: 'Bagul Sonar is a family jewellery business offering gold, silver, diamond and bridal jewellery with personal service.' })
  return (
    <>
      <section className="border-b border-line bg-ivory">
        <div className="container-x py-12 sm:py-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <h1 className="mt-5 max-w-3xl text-[42px] leading-[1.08] sm:text-[60px]">Jewellery for the moments your family remembers</h1>
        </div>
      </section>
      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <Img src={heroImages.story} alt="Intricate gold necklace" w={1000} className="aspect-[4/5] max-h-[600px] w-full" />
        <div className="flex flex-col gap-6 text-[17px] leading-[1.75] text-muted">
          <div className="eyebrow">Our story</div>
          <p>Bagul Sonar is a family jewellery business. We believe buying jewellery should feel personal — something you do with time, trust and the people you love.</p>
          <p>Our showcase brings together gold, silver and diamond jewellery for weddings, festivals and everyday life. Every design is chosen for its craftsmanship and the way it will be worn and cherished.</p>
          <p className="border-l-2 border-gold pl-5 font-display text-[22px] italic leading-snug text-brown">[Add Bagul Sonar’s own story here — when the shop began and what it stands for.]</p>
        </div>
      </section>
      <section className="bg-brown py-16 lg:py-20">
        <div className="container-x grid gap-10 md:grid-cols-3">
          {values.map(([t, d]) => (
            <div key={t} className="border-t border-[#6E5B45] pt-6">
              <h2 className="text-[24px] text-ivory">{t}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-sand">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-x flex flex-col items-center gap-5 py-20 text-center">
        <h2 className="text-[34px] sm:text-[42px]">Come and see the collection</h2>
        <div className="flex flex-wrap justify-center gap-3"><Link to="/jewellery" className="btn-gold">Explore jewellery</Link><Link to="/contact" className="btn-outline">Visit the store</Link></div>
      </section>
    </>
  )
}
