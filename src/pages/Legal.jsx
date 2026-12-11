import Breadcrumbs from '../components/Breadcrumbs'
import { site } from '../config/site'
import { useSeo } from '../lib/helpers'

function LegalPage({ title, children }) {
  useSeo({ title, description: `${title} for the ${site.name} website.` })
  return (
    <>
      <section className="border-b border-line bg-ivory">
        <div className="container-x py-12 sm:py-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
          <h1 className="mt-5 text-[40px] sm:text-[52px]">{title}</h1>
          <p className="mt-3 text-sm text-muted">Draft for review — please have it checked before the site goes live.</p>
        </div>
      </section>
      <article className="container-x max-w-3xl py-14 text-[16px] leading-[1.8] text-muted [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-[26px] [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </article>
    </>
  )
}

export function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This policy explains what information {site.name} collects through this website and how it is used.</p>
      <h2>Information we collect</h2>
      <ul><li>Details you share in the enquiry form: name, mobile number, optional email, your message and the design you asked about.</li><li>Messages you send us on WhatsApp.</li></ul>
      <h2>How we use it</h2>
      <p>Only to respond to your enquiry — for example to share pricing, availability or arrange a visit. We do not sell your information.</p>
      <h2>Your choices</h2>
      <p>You can ask us to update or delete your details at any time by contacting us at {site.phone} or {site.email}.</p>
    </LegalPage>
  )
}

export function Terms() {
  return (
    <LegalPage title="Terms & Conditions">
      <p>This website is a catalogue for {site.name}’s jewellery. It does not sell products online.</p>
      <h2>Product information</h2>
      <p>Photos and descriptions are for reference. Actual weight, finish and stone details may vary slightly; please confirm details in store before purchase.</p>
      <h2>Prices</h2>
      <p>Prices are not shown on this website. They depend on the metal rate on the day of purchase, weight and making charges, and are shared on enquiry.</p>
      <h2>Contact</h2>
      <p>For any questions about these terms, contact us at {site.phone}.</p>
    </LegalPage>
  )
}
