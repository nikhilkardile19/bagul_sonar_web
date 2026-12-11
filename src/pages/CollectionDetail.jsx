import { useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import Img from '../components/Img'
import ProductListing from '../components/ProductListing'
import { getCollection } from '../data/catalog'
import { useSeo } from '../lib/helpers'
import NotFound from './NotFound'

export default function CollectionDetail() {
  const { slug } = useParams()
  const c = getCollection(slug)
  useSeo({ title: c?.name, description: c?.description, image: c?.image })
  if (!c) return <NotFound />
  return (
    <>
      <section className="relative flex min-h-[420px] items-end overflow-hidden sm:min-h-[500px]">
        <Img src={c.image} alt={c.name} eager w={1800} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/30 to-night/10" />
        <div className="container-x relative pb-12 pt-24 text-ivory sm:pb-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Collections', to: '/collections' }, { label: c.name }]} light />
          <h1 className="mt-5 text-[44px] leading-none text-ivory sm:text-[64px]">{c.name}</h1>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-[#EDE4D6]">{c.description}</p>
        </div>
      </section>
      <section className="container-x pb-24 pt-12">
        <ProductListing key={slug} base={{ collection: slug }} />
      </section>
    </>
  )
}
