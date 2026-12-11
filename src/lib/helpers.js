import { useEffect } from 'react'
import { site } from '../config/site'

// ---- images ---------------------------------------------------------------
// Accepts an Unsplash id ("photo-…"), a full URL or a local path.
export function imgUrl(src, w = 1000, h) {
  if (!src) return ''
  if (src.startsWith('http')) return src
  // Local files in public/ ("/images/x.jpg") must include the base path when
  // the site is served from a sub-folder (e.g. GitHub Pages).
  if (src.startsWith('/')) return import.meta.env.BASE_URL + src.slice(1)
  const size = h ? `&h=${h}` : ''
  return `https://images.unsplash.com/${src}?auto=format&fit=crop&w=${w}${size}&q=75`
}
export const imgSrcSet = (src, widths = [400, 700, 1000, 1400]) =>
  src && !src.startsWith('http') && !src.startsWith('/')
    ? widths.map((w) => `${imgUrl(src, w)} ${w}w`).join(', ')
    : undefined

// ---- WhatsApp ---------------------------------------------------------------
export function whatsappLink(product) {
  let text = 'Hello Bagul Sonar,\n\nI would like to know more about your jewellery.'
  if (product) {
    const url = `${window.location.origin}${import.meta.env.BASE_URL}product/${product.slug}`
    text = `Hello Bagul Sonar,\n\nI am interested in the following jewellery design:\n\nProduct Name: ${product.name}\nSKU: ${product.sku}\nProduct URL: ${url}\n\nPlease share more details.`
  }
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`
}

// ---- SEO --------------------------------------------------------------------
function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', content)
}
export function useSeo({ title, description, image, jsonLd }) {
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : `${site.name} – Gold, Silver & Diamond Jewellery`
    document.title = full
    if (description) { setMeta('name', 'description', description); setMeta('property', 'og:description', description) }
    setMeta('property', 'og:title', full)
    if (image) setMeta('property', 'og:image', imgUrl(image, 1200))
    let canon = document.head.querySelector('link[rel="canonical"]')
    if (!canon) { canon = document.createElement('link'); canon.rel = 'canonical'; document.head.appendChild(canon) }
    canon.href = window.location.origin + window.location.pathname
    let ld
    if (jsonLd) {
      ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.text = JSON.stringify(jsonLd)
      document.head.appendChild(ld)
    }
    return () => ld?.remove()
  }, [title, description, image, jsonLd])
}

// ---- Enquiries ----------------------------------------------------------------
// Version 1 keeps enquiries in the browser. Replace `submitEnquiry` with a
// POST to the backend API (e.g. /api/enquiries) when the admin panel is built.
export async function submitEnquiry(data) {
  await new Promise((r) => setTimeout(r, 600))
  const d = new Date()
  const ref = `BSE-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`
  try {
    const list = JSON.parse(localStorage.getItem('bs_enquiries') || '[]')
    list.push({ ...data, ref, createdAt: d.toISOString(), status: 'New' })
    localStorage.setItem('bs_enquiries', JSON.stringify(list))
  } catch { /* storage unavailable */ }
  return { ref }
}

export const validMobile = (v) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s+/g, ''))
export const validEmail = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
