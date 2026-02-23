# Praful Exports Website

A complete, responsive merchant exporter business website for **Praful Exports** (Mumbai), styled with a clean white + blue (`#0066cc`) visual system and built as a static deployment-ready package.

## Project Structure

```text
praful-exports-website/
  index.html
  css/
    style.css
  js/
    app.js
  assets/
    images/
      logo-mark.svg
      premium/
        hero-export.jpg
        about-mumbai.jpg
        insight-trade.jpg
        cat-pharmaceuticals.jpg ... cat-electronics.jpg
        product-01.jpg ... product-12.jpg
```

## Features

- Fixed white header with blue navigation links
- Premium split hero with photography, trust strip, and animated KPI counters
- 3x2 category grid
- Scroll-reveal animations and interactive hover motion
- Dynamic products grid (4/2/1 responsive columns)
- Product management via localStorage CRUD
  - Create (upload form)
  - Read (dynamic grid)
  - Update (card-level update action)
  - Delete (card-level delete action)
- Drag-drop image upload with preview and compression (FileReader + canvas)
- Product category filter + search
- Contact inquiry form validation
- SEO meta tags + JSON-LD schema markup
- Mobile responsive navigation and layouts

## Local Run

1. Open `index.html` directly in browser, or run a static server.
2. Optional local server:

```bash
npx serve praful-exports-website
```

## Deploy to Netlify (Drag and Drop)

1. Open Netlify dashboard.
2. Go to **Sites** -> **Add new site** -> **Deploy manually**.
3. Drag and drop the full `praful-exports-website` folder.
4. Netlify will publish a live URL.

## Deploy to Vercel

1. Install Vercel CLI (optional):

```bash
npm i -g vercel
```

2. From workspace root:

```bash
cd praful-exports-website
vercel
```

3. Follow prompts, select default static settings.

## Notes

- Catalog data persists in browser localStorage under key: `prafulExportsProducts`.
- Clearing browser storage resets to default sample products.
- Premium photography is included in `assets/images/premium/`.
