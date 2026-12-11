import { Link, useParams, useSearchParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import Img from '../components/Img'
import ProductListing from '../components/ProductListing'
import { categories, getCategory, getType, products, types } from '../data/catalog'
import { useSeo } from '../lib/helpers'
import NotFound from './NotFound'

// Handles /jewellery, /jewellery/:category and /jewellery/:category/:type
export default function Jewellery() {
  const { category: cSlug, type: tSlug } = useParams()
  const [sp] = useSearchParams()
  const category = cSlug ? getCategory(cSlug) : null
  const type = tSlug ? getType(tSlug) : null
  const typeFromQuery = !cSlug && sp.get('type') && !sp.get('type').includes(',') ? getType(sp.get('type')) : null

  const title = type ? `${category?.short} ${type.name}` : category ? category.name : typeFromQuery ? typeFromQuery.name : 'All Jewellery'
  useSeo({
    title,
    description: category ? `${category.description} Explore ${category.name.toLowerCase()} at Bagul Sonar.` : 'Browse gold, silver, diamond and bridal jewellery at Bagul Sonar. Filter by type, metal, purity and occasion.',
    image: category?.banner,
  })
  if ((cSlug && !category) || (tSlug && !type)) return <NotFound />

  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Jewellery', to: category ? '/jewellery' : undefined }]
  if (category) crumbs.push({ label: category.short, to: type ? `/jewellery/${category.slug}` : undefined })
  if (type) crumbs.push({ label: type.name })

  const subTypes = category ? types.filter((t) => products.some((p) => p.category === category.slug && p.type === t.slug)) : []

  return (
    <>
      {category ? (
        <section className="grid bg-brown lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col justify-center gap-5 px-5 py-12 sm:px-10 lg:px-16 lg:py-16 xl:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))]">
            <Breadcrumbs items={crumbs} light />
            <h1 className="text-[42px] leading-[1.05] text-ivory sm:text-[58px]">{type ? `${category.short} ${type.name}` : category.name}</h1>
            <p className="max-w-md text-[16px] leading-relaxed text-sand">{category.description}</p>
          </div>
          <Img src={category.banner} alt={category.name} eager w={1400} sizes="(min-width:1024px) 55vw, 100vw" className="min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]" />
        </section>
      ) : (
        <section className="border-b border-line bg-ivory">
          <div className="container-x py-12 sm:py-16">
            <Breadcrumbs items={crumbs} />
            <h1 className="mt-5 text-[42px] leading-tight sm:text-[56px]">{title}</h1>
            <p className="mt-3 max-w-xl text-[16px] text-muted">Every design in our showcase. Prices and availability are shared on enquiry — tap WhatsApp on any piece to ask.</p>
          </div>
        </section>
      )}

      {/* Category / subcategory strip */}
      <section className="container-x pt-10">
        <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
          {category
            ? [{ slug: '', name: `All ${category.short}` }, ...subTypes].map((t) => {
                const to = t.slug ? `/jewellery/${category.slug}/${t.slug}` : `/jewellery/${category.slug}`
                const activeT = (t.slug || undefined) === tSlug
                return <Link key={t.slug || 'all'} to={to} className={`flex h-11 shrink-0 items-center rounded-full border px-5 text-[14px] transition-colors ${activeT ? 'border-brown bg-brown text-ivory' : 'border-line bg-ivory text-brown hover:border-gold'}`}>{t.name}</Link>
              })
            : categories.map((c) => (
                <Link key={c.slug} to={`/jewellery/${c.slug}`} className="group w-[150px] shrink-0 sm:w-[170px]">
                  <Img src={c.image} alt={c.name} w={360} sizes="170px" className="h-[110px] w-full sm:h-[120px]" imgClassName="group-hover:scale-105" />
                  <div className="mt-2.5 border-b border-line pb-2 font-display text-[17px] text-brown group-hover:text-gold-deep">{c.short}</div>
                </Link>
              ))}
        </div>
      </section>

      <section className="container-x pb-24 pt-10">
        <ProductListing key={`${cSlug}-${tSlug}`} base={{ category: cSlug, type: tSlug }} />
      </section>
    </>
  )
}
