// Generates public/sitemap.xml from the catalogue. Set SITE_URL to your domain.
import { writeFileSync } from 'node:fs'
import { categories, collections, products, types } from '../src/data/catalog.js'

const base = (process.env.SITE_URL || 'https://www.bagulsonar.com').replace(/\/$/, '')
const paths = ['/', '/jewellery', '/collections', '/about', '/contact', '/privacy-policy', '/terms',
  ...categories.map((c) => `/jewellery/${c.slug}`),
  ...categories.flatMap((c) => types.filter((t) => products.some((p) => p.category === c.slug && p.type === t.slug)).map((t) => `/jewellery/${c.slug}/${t.slug}`)),
  ...collections.map((c) => `/collections/${c.slug}`),
  ...products.map((p) => `/product/${p.slug}`)]
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml: ${paths.length} URLs`)
