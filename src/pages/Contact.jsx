import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import Img from '../components/Img'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { useEnquiry } from '../components/Enquiry'
import { site } from '../config/site'
import { heroImages } from '../data/catalog'
import { useSeo, whatsappLink } from '../lib/helpers'

export default function Contact() {
  useSeo({ title: 'Contact Us', description: 'Visit Bagul Sonar, call us or chat on WhatsApp about any jewellery design.' })
  const { open } = useEnquiry()
  const rows = [[MapPin, 'Address', site.address], [Phone, 'Phone', site.phone], [Mail, 'Email', site.email], [Clock, 'Opening hours', site.hours]]
  return (
    <>
      <section className="border-b border-line bg-ivory">
        <div className="container-x py-12 sm:py-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          <h1 className="mt-5 text-[42px] sm:text-[56px]">Contact Us</h1>
          <p className="mt-3 max-w-xl text-[16px] text-muted">Ask about any design, check availability or plan a visit. We usually reply on WhatsApp the same day.</p>
        </div>
      </section>
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.15fr] lg:py-24">
        <div className="flex flex-col gap-8">
          <dl className="flex flex-col">
            {rows.map(([I, k, v]) => (
              <div key={k} className="flex gap-4 border-b border-line py-5">
                <I size={22} className="mt-0.5 shrink-0 text-gold" />
                <div><dt className="text-[12px] uppercase tracking-[0.14em] text-muted">{k}</dt><dd className="mt-1 text-[17px] text-brown">{v}</dd></div>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn h-[52px] bg-[#1F7A4D] text-white hover:bg-[#186540]"><WhatsAppIcon /> Chat on WhatsApp</a>
            <button onClick={() => open()} className="btn-gold h-[52px]">Send an enquiry</button>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn-outline h-[52px]">Open in Google Maps</a>
          </div>
        </div>
        <Img src={heroImages.store} alt="Jewellery display in store" w={1200} className="min-h-[340px] w-full lg:min-h-[480px]" />
      </section>
    </>
  )
}
