import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from './ProductCard'
import { allOccasions, byNewest, categories, metals, products, purities, types } from '../data/catalog'

const PAGE = 12
const listParam = (sp, k) => (sp.get(k) ? sp.get(k).split(',').filter(Boolean) : [])

// Shared catalogue grid with search, filters, sorting and "load more".
// `base` locks filters that come from the page itself (category, type, collection).
export default function ProductListing({ base = {} }) {
  const [sp, setSp] = useSearchParams()
  const [drawer, setDrawer] = useState(false)
  const [shown, setShown] = useState(PAGE)

  const q = sp.get('q') || ''
  const sort = sp.get('sort') || 'featured'
  const sel = {
    category: listParam(sp, 'category'),
    type: listParam(sp, 'type'),
    metal: listParam(sp, 'metal'),
    purity: listParam(sp, 'purity'),
    occasion: listParam(sp, 'occasion'),
  }

  const scoped = useMemo(() => products.filter((p) =>
    (!base.category || p.category === base.category) &&
    (!base.type || p.type === base.type) &&
    (!base.collection || p.collections.includes(base.collection))
  ), [base.category, base.type, base.collection])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    let r = scoped.filter((p) =>
      (!term || [p.name, p.sku, p.type, p.metal, p.short, p.category].join(' ').toLowerCase().includes(term)) &&
      (!sel.category.length || sel.category.includes(p.category)) &&
      (!sel.type.length || sel.type.includes(p.type)) &&
      (!sel.metal.length || sel.metal.includes(p.metal)) &&
      (!sel.purity.length || sel.purity.includes(p.purity)) &&
      (!sel.occasion.length || sel.occasion.some((o) => p.occasions.includes(o)))
    )
    r = [...r].sort(sort === 'newest' ? byNewest : (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || byNewest(a, b))
    return r
  }, [scoped, q, sort, sp]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => setShown(PAGE), [sp])
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : '' }, [drawer])

  const update = (k, v) => {
    const next = new URLSearchParams(sp)
    if (v === '' || (Array.isArray(v) && !v.length)) next.delete(k)
    else next.set(k, Array.isArray(v) ? v.join(',') : v)
    setSp(next, { replace: true })
  }
  const toggle = (k, v) => update(k, sel[k].includes(v) ? sel[k].filter((x) => x !== v) : [...sel[k], v])
  const clearAll = () => setSp(new URLSearchParams(sort !== 'featured' ? { sort } : {}), { replace: true })

  const count = (k, v) => scoped.filter((p) => (k === 'occasion' ? p.occasions.includes(v) : p[k] === v)).length
  const groups = [
    !base.category && { k: 'category', label: 'Category', opts: categories.map((c) => [c.slug, c.short]) },
    !base.type && { k: 'type', label: 'Jewellery type', opts: types.map((t) => [t.slug, t.name]) },
    { k: 'metal', label: 'Metal', opts: metals.map((m) => [m, m]) },
    { k: 'purity', label: 'Purity', opts: purities.map((m) => [m, m === '925' ? '925 Silver' : m]) },
    { k: 'occasion', label: 'Occasion', opts: allOccasions.map((m) => [m, m]) },
  ].filter(Boolean).map((g) => ({ ...g, opts: g.opts.filter(([v]) => count(g.k, v) > 0) })).filter((g) => g.opts.length)

  const active = groups.flatMap((g) => sel[g.k].map((v) => [g.k, v, g.opts.find((o) => o[0] === v)?.[1] || v]))

  const filters = (
    <div className="flex flex-col gap-7">
      <label className="block">
        <span className="mb-2 block text-[12px] uppercase tracking-[0.14em] text-muted">Search</span>
        <span className="relative block">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input type="search" value={q} onChange={(e) => update('q', e.target.value)} placeholder="Name or SKU" className="field h-11 py-0 pl-10" />
        </span>
      </label>
      {groups.map((g) => (
        <fieldset key={g.k} className="border-t border-line pt-5">
          <legend className="mb-3 text-[12px] uppercase tracking-[0.14em] text-muted">{g.label}</legend>
          <div className="flex flex-col gap-1">
            {g.opts.map(([v, l]) => (
              <label key={v} className="flex min-h-[34px] cursor-pointer items-center gap-3 text-[14px] text-brown">
                <input type="checkbox" checked={sel[g.k].includes(v)} onChange={() => toggle(g.k, v)} className="h-[18px] w-[18px] accent-gold" />
                <span className="flex-1">{l}</span>
                <span className="text-[12px] text-muted">{count(g.k, v)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  )

  return (
    <div className="flex gap-12">
      <aside className="hidden w-[240px] shrink-0 lg:block" aria-label="Filters">{filters}</aside>

      <div className="min-w-0 flex-1">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[14px] text-muted" aria-live="polite">{results.length} {results.length === 1 ? 'design' : 'designs'}{q && <> for “<span className="text-brown">{q}</span>”</>}</p>
          <div className="flex gap-2">
            <button onClick={() => setDrawer(true)} className="flex h-11 items-center gap-2 border border-line bg-ivory px-4 text-[14px] font-medium text-brown lg:hidden"><SlidersHorizontal size={16} /> Filters{active.length > 0 && ` (${active.length})`}</button>
            <label className="flex items-center gap-2 text-[14px] text-muted">
              <span className="max-sm:sr-only">Sort by</span>
              <select value={sort} onChange={(e) => update('sort', e.target.value === 'featured' ? '' : e.target.value)} className="h-11 border border-line bg-ivory px-3 text-[14px] text-brown focus:border-gold focus:outline-none">
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>
        </div>

        {active.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {active.map(([k, v, l]) => (
              <button key={k + v} onClick={() => toggle(k, v)} className="flex h-9 items-center gap-1.5 rounded-full border border-gold/50 bg-ivory pl-3.5 pr-2.5 text-[13px] text-brown hover:border-gold">{l} <X size={14} /></button>
            ))}
            <button onClick={clearAll} className="ml-1 text-[13px] text-muted underline hover:text-brown">Clear all</button>
          </div>
        )}

        {results.length ? (
          <>
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
              {results.slice(0, shown).map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
            {shown < results.length && (
              <div className="mt-14 flex flex-col items-center gap-3">
                <p className="text-[13px] text-muted">Showing {shown} of {results.length}</p>
                <button onClick={() => setShown((n) => n + PAGE)} className="btn-outline">Load more designs</button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 border border-dashed border-line px-6 py-20 text-center">
            <h3 className="text-2xl">No designs match these filters</h3>
            <p className="max-w-sm text-[15px] text-muted">Try removing a filter, or ask us on WhatsApp — we may have something similar in store.</p>
            <button onClick={clearAll} className="btn-outline mt-2">Clear filters</button>
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-night/50 transition-opacity ${drawer ? 'opacity-100' : 'opacity-0'}`} onClick={() => setDrawer(false)} />
        <div role="dialog" aria-modal="true" aria-label="Filters" className={`absolute inset-y-0 right-0 flex w-[88%] max-w-[380px] flex-col bg-ivory transition-transform duration-300 ${drawer ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <span className="font-display text-xl text-brown">Filters</span>
            <button onClick={() => setDrawer(false)} className="flex h-11 w-11 items-center justify-center text-brown" aria-label="Close filters"><X size={22} /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-6">{filters}</div>
          <div className="flex gap-3 border-t border-line p-4">
            <button onClick={clearAll} className="btn-outline flex-1">Clear</button>
            <button onClick={() => setDrawer(false)} className="btn-gold flex-1">Show {results.length}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
