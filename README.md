# Bagul Sonar – public website (Version 1)

React + Vite + Tailwind CSS catalogue site for Bagul Sonar. No prices, no cart — customers browse and enquire by WhatsApp or the enquiry form.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/ (also writes public/sitemap.xml)
npm run preview    # serve the build locally
```

## Before going live

1. **Business details** – edit `src/config/site.js`: WhatsApp number (digits only, with 91), phone, email, address, opening hours, Google Maps link, social links.
2. **Photos** – product and banner photos are free-licence Unsplash images used as stand-ins. Replace them with your own photos: put files in `public/images/` and use paths like `/images/haar-1.jpg` in `src/data/catalog.js`.
3. **Products** – edit `src/data/catalog.js` (names, SKUs, weights, descriptions, collections). Weights are blank until filled in; empty specs are hidden automatically.
4. **About page & legal pages** – replace the placeholder story text and have the Privacy Policy / Terms reviewed.
5. **Domain** – set `SITE_URL` when building (e.g. `SITE_URL=https://yourdomain.com npm run build`) and update the sitemap line in `public/robots.txt`.

## Structure

```
src/
  config/site.js         business settings (future: admin Website Settings)
  data/catalog.js        categories, types, collections, products (future: API)
  lib/helpers.js         image URLs, WhatsApp links, SEO tags, enquiry submit
  components/            Header, Footer, ProductCard, ProductListing, Enquiry modal…
  pages/                 Home, Jewellery (all/category/type), Collections, Product, About, Contact, Legal
```

Enquiries are currently saved in the visitor's browser (`localStorage`) and the visitor gets a reference number. When the admin panel/backend is built, replace `submitEnquiry` in `src/lib/helpers.js` with a POST to the API.

Hosting: works on any static host. `public/_redirects` (Netlify) and `vercel.json` (Vercel) send every route to `index.html`.

**GitHub Pages:** `.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup: repo **Settings → Pages → Source: GitHub Actions**. The site is served at `https://<owner>.github.io/<repo>/`. The workflow sets `BASE_PATH` so routes and assets work under that sub-folder, and copies `index.html` to `404.html` so deep links load. With a custom domain, set `BASE_PATH` to `/` in the workflow.
