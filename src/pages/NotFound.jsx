import { Link } from 'react-router-dom'
import { useSeo } from '../lib/helpers'

export default function NotFound() {
  useSeo({ title: 'Page not found' })
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center gap-5 py-24 text-center">
      <div className="eyebrow">404</div>
      <h1 className="text-[44px]">We couldn’t find that page</h1>
      <p className="max-w-md text-muted">The design may have moved or is no longer in our showcase.</p>
      <div className="flex flex-wrap justify-center gap-3"><Link to="/jewellery" className="btn-gold">Browse jewellery</Link><Link to="/" className="btn-outline">Go home</Link></div>
    </section>
  )
}
