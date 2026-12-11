import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Loader2, X } from 'lucide-react'
import { submitEnquiry, validEmail, validMobile, whatsappLink } from '../lib/helpers'
import WhatsAppIcon from './WhatsAppIcon'

const Ctx = createContext({ open: () => {} })
export const useEnquiry = () => useContext(Ctx)

export function EnquiryProvider({ children }) {
  const [state, setState] = useState({ open: false, product: null })
  const open = useCallback((product = null) => setState({ open: true, product }), [])
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), [])
  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {state.open && <EnquiryModal product={state.product} onClose={close} />}
    </Ctx.Provider>
  )
}

const empty = { name: '', mobile: '', email: '', message: '', consent: false, website: '' }

function EnquiryModal({ product, onClose }) {
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [ref, setRef] = useState('')
  const firstField = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'
    firstField.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const els = panel.current.querySelectorAll('button, a[href], input, textarea')
        const first = els[0], last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [onClose])

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  async function onSubmit(e) {
    e.preventDefault()
    if (f.website) return // spam honeypot
    const err = {}
    if (f.name.trim().length < 2) err.name = 'Please enter your name.'
    if (!validMobile(f.mobile)) err.mobile = 'Please enter a valid 10-digit mobile number.'
    if (!validEmail(f.email)) err.email = 'Please enter a valid email address.'
    if (!f.consent) err.consent = 'Please accept to continue.'
    setErrors(err)
    if (Object.keys(err).length) return
    setStatus('sending')
    try {
      const res = await submitEnquiry({ name: f.name.trim(), mobile: f.mobile.trim(), email: f.email.trim(), message: f.message.trim(), productName: product?.name || null, sku: product?.sku || null, source: 'Website form' })
      setRef(res.ref); setStatus('done')
    } catch { setStatus('error') }
  }

  const err = (k) => errors[k] && <p id={`${k}-err`} className="mt-1 text-[13px] text-[#9B2C2C]">{errors[k]}</p>

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-night/60 p-0 animate-fade-in sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="enq-title" className="relative max-h-[92vh] w-full max-w-[540px] overflow-y-auto bg-ivory p-6 shadow-2xl sm:p-9">
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center text-brown hover:text-gold-deep"><X size={20} /></button>

        {status === 'done' ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold"><Check size={26} /></div>
            <h2 id="enq-title" className="text-3xl">Thank you</h2>
            <p className="text-[15px] leading-relaxed text-muted">We’ve received your enquiry and will get back to you soon.<br />Your reference: <strong className="text-brown">{ref}</strong></p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <button onClick={onClose} className="btn-outline">Continue browsing</button>
              <a href={whatsappLink(product)} target="_blank" rel="noreferrer" className="btn-dark"><WhatsAppIcon /> Chat on WhatsApp</a>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <h2 id="enq-title" className="pr-10 text-[28px] leading-tight">{product ? 'Enquire about this design' : 'Send us an enquiry'}</h2>
            <p className="mt-1.5 text-sm text-muted">We’ll call or WhatsApp you back. Prices and availability are shared on request.</p>
            <div className="mt-6 flex flex-col gap-4">
              {product && (
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-[13px] font-medium text-brown">Product<input className="field mt-1.5 bg-[#F1ECE3]" value={product.name} readOnly /></label>
                  <label className="text-[13px] font-medium text-brown">SKU<input className="field mt-1.5 bg-[#F1ECE3]" value={product.sku} readOnly /></label>
                </div>
              )}
              <label className="text-[13px] font-medium text-brown">Your name *
                <input ref={firstField} className="field mt-1.5" value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
                {err('name')}
              </label>
              <label className="text-[13px] font-medium text-brown">Mobile number *
                <input className="field mt-1.5" type="tel" inputMode="tel" value={f.mobile} onChange={set('mobile')} autoComplete="tel" placeholder="10-digit mobile" aria-invalid={!!errors.mobile} aria-describedby={errors.mobile ? 'mobile-err' : undefined} />
                {err('mobile')}
              </label>
              <label className="text-[13px] font-medium text-brown">Email <span className="font-normal text-muted">(optional)</span>
                <input className="field mt-1.5" type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
                {err('email')}
              </label>
              <label className="text-[13px] font-medium text-brown">Message
                <textarea className="field mt-1.5 resize-y" rows={3} value={f.message} onChange={set('message')} placeholder="Size, occasion or anything you’d like to ask" />
              </label>
              <input type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} className="hidden" aria-hidden="true" />
              <div>
                <label className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                  <input type="checkbox" checked={f.consent} onChange={set('consent')} className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-gold" aria-describedby={errors.consent ? 'consent-err' : undefined} />
                  <span>I agree to be contacted about this enquiry and accept the <Link to="/privacy-policy" onClick={onClose} className="underline hover:text-brown">Privacy Policy</Link>.</span>
                </label>
                {err('consent')}
              </div>
              {status === 'error' && <p className="text-sm text-[#9B2C2C]">Something went wrong. Please try again or reach us on WhatsApp.</p>}
              <button type="submit" disabled={status === 'sending'} className="btn-gold h-[52px] w-full">
                {status === 'sending' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : 'Send enquiry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
