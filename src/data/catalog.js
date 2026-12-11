// Catalogue data for Version 1 of the public site.
// Shaped like the planned database tables (categories, product types,
// collections, products, product_images) so it can be swapped for API calls.
// Photos: free-licence images from Unsplash (unsplash.com/license), used as
// stand-ins until Bagul Sonar's own product photography is ready.

export const categories = [
  { slug: 'gold', name: 'Gold Jewellery', short: 'Gold', description: '22K and 18K pieces, from heirloom haars to light everyday chains.', image: 'photo-1758995115857-2de1eb6283d0', banner: 'photo-1640183298005-3a4497cc6a37' },
  { slug: 'bridal', name: 'Bridal Jewellery', short: 'Bridal', description: 'Complete sets and statement pieces for the wedding day and every ritual around it.', image: 'photo-1628532730171-5428e3e0f0f5', banner: 'photo-1613665667184-81bb9b8605e2' },
  { slug: 'diamond', name: 'Diamond Jewellery', short: 'Diamond', description: 'Rings, studs, pendants and bracelets that catch the light.', image: 'photo-1605100804763-247f67b3557e', banner: 'photo-1607703829739-c05b7beddf60' },
  { slug: 'silver', name: 'Silver Jewellery', short: 'Silver', description: 'Bracelets, earrings and gifting pieces in sterling silver.', image: 'photo-1786052351994-37c1af4c55d7', banner: 'photo-1786052348368-9c23c72205f9' },
  { slug: 'daily-wear', name: 'Daily Wear', short: 'Daily Wear', description: 'Light, comfortable pieces made to be worn every day.', image: 'photo-1773929345739-94db8a4ccd0c', banner: 'photo-1659708701940-e60893ef03d0' },
  { slug: 'traditional', name: 'Traditional Jewellery', short: 'Traditional', description: 'Temple, antique and kundan work rooted in Indian craft.', image: 'photo-1758995115518-26f90aa61b97', banner: 'photo-1758995116383-f51775896add' },
]

export const types = [
  { slug: 'necklaces', name: 'Necklaces' },
  { slug: 'earrings', name: 'Earrings' },
  { slug: 'rings', name: 'Rings' },
  { slug: 'bangles', name: 'Bangles' },
  { slug: 'bracelets', name: 'Bracelets' },
  { slug: 'chains', name: 'Chains' },
  { slug: 'pendants', name: 'Pendants' },
  { slug: 'mangalsutra', name: 'Mangalsutra' },
  { slug: 'anklets', name: 'Anklets' },
]

export const collections = [
  { slug: 'royal-heritage', name: 'Royal Heritage', description: 'Antique-finish gold inspired by courtly Indian jewellery — rich, layered and made to be handed down.', image: 'photo-1640183298005-3a4497cc6a37' },
  { slug: 'wedding', name: 'Wedding Collection', description: 'Bridal sets, chokers and finishing pieces for the bride and her family.', image: 'photo-1570212773364-e30cd076539e' },
  { slug: 'contemporary', name: 'Contemporary Collection', description: 'Clean lines and modern shapes for today’s wardrobe.', image: 'photo-1543294001-f7cd5d7fb516' },
  { slug: 'festive', name: 'Festive Collection', description: 'Statement pieces for Diwali, Navratri and every celebration in between.', image: 'photo-1758995116383-f51775896add' },
  { slug: 'everyday-elegance', name: 'Everyday Elegance', description: 'Light gold and silver to wear from morning to evening.', image: 'photo-1611107683227-e9060eccd846' },
]

export const occasions = [
  { slug: 'bridal', name: 'Wedding & Bridal', label: 'Bridal', image: 'photo-1613665667184-81bb9b8605e2', to: '/jewellery/bridal' },
  { slug: 'festive', name: 'Festive Celebrations', label: 'Festive', image: 'photo-1763578590148-fbac0711f3b2', to: '/collections/festive' },
  { slug: 'daily', name: 'Everyday Elegance', label: 'Daily Wear', image: 'photo-1481980235850-66e47651e431', to: '/jewellery/daily-wear' },
]

export const heroImages = {
  main: 'photo-1688382654723-a7366006519b',
  detail: 'photo-1762686130435-897de4b26aac',
  story: 'photo-1695050049047-54e27a908898',
  store: 'photo-1764512680324-048f158cab2b',
}

const p = (o) => ({ grossWeight: null, netWeight: null, stones: null, gender: 'Women', collections: [], isNew: false, isFeatured: false, ...o })

// `added` drives "newest" sorting. Weights are left empty until real values are entered.
export const products = [
  p({ slug: 'kundan-rani-haar', name: 'Kundan Rani Haar', sku: 'BS-NK-1024', category: 'bridal', type: 'necklaces', metal: 'Yellow Gold', purity: '22K', occasions: ['Bridal', 'Festive'], stones: 'Kundan, pearl', collections: ['royal-heritage', 'wedding'], isNew: true, isFeatured: true, added: '2026-12-01',
    short: 'A long bridal haar with kundan settings and pearl detailing.',
    description: 'A long bridal haar with hand-set kundan stones and fine bead work, finished in antique 22K gold. Designed to sit beautifully over a lehenga or silk saree, it pairs well with chandbalis or jhumkas.',
    images: ['photo-1758995115518-26f90aa61b97', 'photo-1640183298005-3a4497cc6a37', 'photo-1707149974686-0c198fdebd51'] }),
  p({ slug: 'polki-chandbali', name: 'Polki Chandbali Earrings', sku: 'BS-ER-0412', category: 'traditional', type: 'earrings', metal: 'Yellow Gold', purity: '22K', occasions: ['Bridal', 'Festive'], stones: 'Polki, red stones', collections: ['wedding', 'festive'], isNew: true, added: '2026-11-28',
    short: 'Crescent chandbalis with red stones and gold drops.',
    description: 'Crescent-shaped chandbali earrings with red stone accents and delicate gold drops. A classic choice for weddings and festive evenings.',
    images: ['photo-1653227907864-560dce4c252d', 'photo-1648291531524-97afa1c2ac30'] }),
  p({ slug: 'antique-gold-kada', name: 'Antique Gold Kada', sku: 'BS-BG-0218', category: 'traditional', type: 'bangles', metal: 'Yellow Gold', purity: '22K', occasions: ['Festive', 'Bridal'], collections: ['royal-heritage', 'festive'], isNew: true, added: '2026-11-25',
    short: 'Ornate stacked kadas with antique detailing.',
    description: 'Ornate antique-finish kadas with fine engraved detailing. Wear a pair on each wrist or stack with thinner bangles.',
    images: ['photo-1758995116383-f51775896add', 'photo-1787769499046-8a94b2de1f62'] }),
  p({ slug: 'solitaire-halo-ring', name: 'Solitaire Halo Ring', sku: 'BS-RG-0907', category: 'diamond', type: 'rings', metal: 'White Gold', purity: '18K', occasions: ['Engagement', 'Daily Wear'], stones: 'Diamond', collections: ['contemporary'], isNew: true, isFeatured: true, added: '2026-11-22',
    short: 'A centre diamond framed by a halo of smaller stones.',
    description: 'A centre diamond framed by a halo of smaller diamonds on a slim band. A timeless engagement ring that also works as an everyday statement.',
    images: ['photo-1605100804763-247f67b3557e', 'photo-1607703829739-c05b7beddf60'] }),
  p({ slug: 'temple-crown-pendant', name: 'Temple Crown Pendant', sku: 'BS-PD-0150', category: 'traditional', type: 'pendants', metal: 'Yellow Gold', purity: '22K', occasions: ['Festive', 'Daily Wear'], collections: ['royal-heritage'], isFeatured: true, added: '2026-11-10',
    short: 'Gold pendant with crown motif on a fine chain.',
    description: 'A gold pendant with a crown motif, inspired by temple jewellery, on a fine link chain.',
    images: ['photo-1685970731194-e27b477e87ba', 'photo-1773929345739-94db8a4ccd0c'] }),
  p({ slug: 'classic-mangalsutra', name: 'Classic Black Bead Mangalsutra', sku: 'BS-MS-0071', category: 'gold', type: 'mangalsutra', metal: 'Yellow Gold', purity: '22K', occasions: ['Bridal', 'Daily Wear'], collections: ['wedding', 'everyday-elegance'], isFeatured: true, added: '2026-11-05',
    short: 'Black bead mangalsutra with a gold pendant.',
    description: 'Traditional black beads strung with gold links and a gold pendant. Light enough to wear every day.',
    images: ['photo-1651160670627-2896ddf7822f', 'photo-1662434923031-b9bf1b6c10e2'] }),
  p({ slug: 'silver-charm-bracelet', name: 'Silver Charm Bracelet', sku: 'BS-BR-0031', category: 'silver', type: 'bracelets', metal: 'Silver', purity: '925', occasions: ['Daily Wear', 'Gifting'], collections: ['everyday-elegance'], isFeatured: true, added: '2026-10-30',
    short: 'Sterling silver bracelet with pearl and sea charms.',
    description: 'A sterling silver chain bracelet with a pearl and small sea-inspired charms. A thoughtful gift.',
    images: ['photo-1786052351987-ec8de5eb1851', 'photo-1786052351994-37c1af4c55d7'] }),
  p({ slug: 'twisted-rope-chain', name: 'Twisted Rope Chain', sku: 'BS-CH-0333', category: 'gold', type: 'chains', metal: 'Yellow Gold', purity: '22K', occasions: ['Daily Wear'], collections: ['everyday-elegance'], isFeatured: true, added: '2026-10-28', gender: 'Unisex',
    short: 'A classic rope chain that suits pendants or wears alone.',
    description: 'A classic twisted rope chain in 22K gold. Wear it alone or with a pendant.',
    images: ['photo-1611107683227-e9060eccd846', 'photo-1585711715631-1e6bf224f092'] }),
  p({ slug: 'gold-jhumka', name: 'Gold Jhumka Earrings', sku: 'BS-ER-0420', category: 'gold', type: 'earrings', metal: 'Yellow Gold', purity: '22K', occasions: ['Festive', 'Daily Wear'], collections: ['festive'], isNew: true, added: '2026-11-30',
    short: 'Bell-shaped jhumkas with fine gold detailing.',
    description: 'Bell-shaped jhumka earrings with fine gold detailing — easy to pair with sarees and kurtas alike.',
    images: ['photo-1727990865600-91f8cb8b0168', 'photo-1762686130435-897de4b26aac'] }),
  p({ slug: 'diamond-heart-pendant', name: 'Diamond Heart Pendant', sku: 'BS-PD-0181', category: 'diamond', type: 'pendants', metal: 'White Gold', purity: '18K', occasions: ['Gifting', 'Daily Wear'], stones: 'Diamond', collections: ['contemporary'], added: '2026-10-20',
    short: 'Heart-shaped pendant set with diamonds.',
    description: 'A heart-shaped pendant set with diamonds, on a fine chain. A lovely anniversary gift.',
    images: ['photo-1605100804567-1ffe942b5cd6'] }),
  p({ slug: 'rose-gold-pink-stone-ring', name: 'Rose Gold Pink Stone Ring', sku: 'BS-RG-0915', category: 'diamond', type: 'rings', metal: 'Rose Gold', purity: '18K', occasions: ['Engagement', 'Gifting'], stones: 'Pink stone, diamonds', collections: ['contemporary'], isFeatured: true, added: '2026-10-18',
    short: 'Rectangular pink stone surrounded by diamonds.',
    description: 'A rectangular pink stone surrounded by small diamonds on a rose gold band.',
    images: ['photo-1603561591411-07134e71a2a9'] }),
  p({ slug: 'gold-beaded-bracelet', name: 'Gold & Silver Beaded Bracelet', sku: 'BS-BR-0095', category: 'daily-wear', type: 'bracelets', metal: 'Yellow Gold', purity: '18K', occasions: ['Daily Wear'], collections: ['everyday-elegance'], added: '2026-10-12',
    short: 'Two-tone beaded bracelets to stack.',
    description: 'Two-tone beaded bracelets in gold and silver, made to be stacked and worn every day.',
    images: ['photo-1626784215013-13322cb0e471', 'photo-1626784214765-754de4c5a77b'] }),
  p({ slug: 'bridal-necklace-set', name: 'Bridal Necklace & Earring Set', sku: 'BS-NK-1019', category: 'bridal', type: 'necklaces', metal: 'Yellow Gold', purity: '22K', occasions: ['Bridal'], collections: ['wedding', 'royal-heritage'], isNew: true, added: '2026-11-18',
    short: 'A coordinated necklace and earring set for the bride.',
    description: 'A coordinated gold necklace and earring set, designed as the centrepiece of a bridal look.',
    images: ['photo-1758995115857-2de1eb6283d0', 'photo-1695049918857-1e27d67782e5'] }),
  p({ slug: 'diamond-drop-earrings', name: 'Diamond Drop Earrings', sku: 'BS-ER-0433', category: 'diamond', type: 'earrings', metal: 'White Gold', purity: '18K', occasions: ['Engagement', 'Festive'], stones: 'Diamond', collections: ['contemporary'], added: '2026-10-05',
    short: 'Graceful diamond drops for evenings out.',
    description: 'Graceful diamond drop earrings in white gold, made for evenings and celebrations.',
    images: ['photo-1597055952513-4e9bce9345c3'] }),
  p({ slug: 'studded-gold-band', name: 'Studded Gold Band', sku: 'BS-RG-0921', category: 'gold', type: 'rings', metal: 'Yellow Gold', purity: '22K', occasions: ['Daily Wear'], collections: ['everyday-elegance'], added: '2026-09-28', gender: 'Unisex',
    short: 'A simple gold band for every day.',
    description: 'A simple, comfortable gold band you can wear every day.',
    images: ['photo-1617038260897-41a1f14a8ca0', 'photo-1543294001-f7cd5d7fb516'] }),
  p({ slug: 'gold-bangle-pair', name: 'Gold Bangle Pair', sku: 'BS-BG-0230', category: 'gold', type: 'bangles', metal: 'Yellow Gold', purity: '22K', occasions: ['Festive', 'Daily Wear'], collections: ['festive'], isFeatured: true, added: '2026-09-20',
    short: 'A pair of classic gold bangles.',
    description: 'A pair of classic gold bangles with a polished finish — a staple of every jewellery box.',
    images: ['photo-1679156271456-d6068c543ee7', 'photo-1690175867343-2af70ea57537'] }),
  p({ slug: 'silver-snake-bracelet', name: 'Silver Snake Bracelet', sku: 'BS-BR-0102', category: 'silver', type: 'bracelets', metal: 'Silver', purity: '925', occasions: ['Daily Wear', 'Gifting'], collections: ['contemporary'], isNew: true, added: '2026-11-15',
    short: 'Sculpted snake-design cuff in sterling silver.',
    description: 'A sculpted snake-design bracelet in sterling silver — bold yet easy to wear.',
    images: ['photo-1786052348368-9c23c72205f9', 'photo-1786052347961-2c8a996d3d8d'] }),
  p({ slug: 'layered-gold-necklace', name: 'Layered Gold Necklace', sku: 'BS-NK-1031', category: 'daily-wear', type: 'necklaces', metal: 'Yellow Gold', purity: '18K', occasions: ['Daily Wear'], collections: ['everyday-elegance', 'contemporary'], added: '2026-09-15',
    short: 'Fine layered chains for a modern look.',
    description: 'Fine layered chains in 18K gold for an easy, modern look.',
    images: ['photo-1659708701940-e60893ef03d0'] }),
  p({ slug: 'floral-gold-necklace', name: 'Floral Gold Necklace', sku: 'BS-NK-1036', category: 'gold', type: 'necklaces', metal: 'Yellow Gold', purity: '22K', occasions: ['Festive'], stones: 'White stones', collections: ['festive'], added: '2026-09-10',
    short: 'Gold chain with white floral motifs.',
    description: 'A gold chain set with small white floral motifs — light and festive.',
    images: ['photo-1685970731571-72ede0cb26ea'] }),
  p({ slug: 'silver-sapphire-pendant', name: 'Silver Blue Stone Pendant', sku: 'BS-PD-0192', category: 'silver', type: 'pendants', metal: 'Silver', purity: '925', occasions: ['Gifting'], stones: 'Blue stone', collections: [], added: '2026-09-02',
    short: 'Sterling silver pendant with a blue stone.',
    description: 'A sterling silver pendant with a deep blue stone on a fine chain.',
    images: ['photo-1599643477877-530eb83abc8e'] }),
  p({ slug: 'silver-snake-earrings', name: 'Silver Snake Chain Earrings', sku: 'BS-ER-0440', category: 'silver', type: 'earrings', metal: 'Silver', purity: '925', occasions: ['Daily Wear'], collections: ['contemporary'], added: '2026-08-28',
    short: 'Long snake-chain earrings in silver.',
    description: 'Long, fluid snake-chain earrings in sterling silver.',
    images: ['photo-1786052351703-f4a67662ea10'] }),
  p({ slug: 'gold-red-bead-necklace', name: 'Gold & Red Bead Necklace', sku: 'BS-NK-1042', category: 'traditional', type: 'necklaces', metal: 'Yellow Gold', purity: '22K', occasions: ['Festive', 'Bridal'], stones: 'Red beads', collections: ['festive', 'wedding'], added: '2026-08-20',
    short: 'Traditional red bead necklace with gold accents.',
    description: 'A traditional necklace of red beads with gold accents, worn at festivals and weddings.',
    images: ['photo-1617191880362-aac615de3c26'] }),
  p({ slug: 'diamond-tennis-bracelet', name: 'Diamond Gold Bracelet', sku: 'BS-BR-0110', category: 'diamond', type: 'bracelets', metal: 'Yellow Gold', purity: '18K', occasions: ['Engagement', 'Festive'], stones: 'Diamond', collections: ['contemporary'], added: '2026-08-12',
    short: 'Gold bracelet set with a line of diamonds.',
    description: 'A gold bracelet set with a continuous line of diamonds.',
    images: ['photo-1611598935678-c88dca238fce'] }),
  p({ slug: 'gold-silver-bead-necklace', name: 'Gold & Silver Bead Necklace', sku: 'BS-NK-1050', category: 'daily-wear', type: 'necklaces', metal: 'Two-tone', purity: '18K', occasions: ['Daily Wear'], collections: ['everyday-elegance'], added: '2026-08-01',
    short: 'Two-tone bead necklace for everyday wear.',
    description: 'A two-tone necklace of gold and silver beads for everyday wear.',
    images: ['photo-1589095053205-8fc842336f4a', 'photo-1611591437281-460bfbe1220a'] }),
]

// ---- lookups ------------------------------------------------------------
export const getCategory = (slug) => categories.find((c) => c.slug === slug)
export const getType = (slug) => types.find((t) => t.slug === slug)
export const getCollection = (slug) => collections.find((c) => c.slug === slug)
export const getProduct = (slug) => products.find((x) => x.slug === slug)

export const unique = (arr) => [...new Set(arr)].sort()
export const metals = unique(products.map((x) => x.metal))
export const purities = unique(products.map((x) => x.purity))
export const allOccasions = unique(products.flatMap((x) => x.occasions))

export const byNewest = (a, b) => b.added.localeCompare(a.added)
export const newArrivals = () => products.filter((x) => x.isNew).sort(byNewest)
export const featured = () => products.filter((x) => x.isFeatured)

export function related(product, n = 4) {
  const score = (x) => (x.type === product.type ? 2 : 0) + (x.category === product.category ? 1 : 0)
  return products
    .filter((x) => x.slug !== product.slug)
    .map((x) => [score(x), x])
    .sort((a, b) => b[0] - a[0] || byNewest(a[1], b[1]))
    .slice(0, n)
    .map(([, x]) => x)
}
