# Norra — Fashion e-commerce product page

A modern, editorial product page for **The Aurel Tote** — a handcrafted leather bag from Norra (a Scandinavian-meets-Mediterranean fashion label). Built with React + Vite.

Designed in the spirit of Aesop, Acne Studios, and COS — minimal, typographic, photographic.

## Run locally

```bash
npm install
npm run dev
```

Opens at **http://localhost:5176**.

## Build for production

```bash
npm run build
npm run preview
```

## Sections

1. **Navbar** — minimal sticky header with logo, nav links, search/account/bag icons (bag shows live cart count), fullscreen mobile menu
2. **ProductHero** — main product display: image gallery with thumbnails, variant picker (4 colors), quantity stepper, "Add to bag" with success feedback, free-shipping/returns trust bar
3. **ProductDetails** — accordion: Description / Materials / Dimensions / Care / Shipping & Returns
4. **Craft** — editorial brand-story section with photo, paragraphs, and signature
5. **Related** — 4-up grid of related products with hover quick-add
6. **Newsletter** — email signup with success state
7. **Footer** — minimal: brand + 3 link columns + payment pills + legal

## How to customize

- **Brand colors:** edit CSS variables at the top of `src/styles/global.css`
- **Product copy:** open `src/components/ProductHero.jsx` — name, price, colors, copy are all in one object near the top
- **Accordion details:** edit `src/components/ProductDetails.jsx`
- **Related products:** edit the `items` array in `src/components/Related.jsx`
- **Photos:** replace the Unsplash URLs with your own (drop images in `public/images/` and reference as `/images/yourfile.jpg`)

## Deploy to GitHub + Vercel

```bash
cd /Users/mac/Documents/norra-fashion
git init
git add .
git commit -m "Initial commit"
gh repo create norra-fashion --public --source=. --remote=origin --push
```

Then vercel.com → Import Project → pick the repo → Deploy.

## File map

```
norra-fashion/
├── index.html
├── package.json
├── vite.config.js
├── public/favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx              ← cart state lives here, passed to Navbar + ProductHero
    ├── styles/global.css    ← design tokens, base styles, button primitives
    └── components/
        ├── Navbar.{jsx,css}
        ├── ProductHero.{jsx,css}
        ├── ProductDetails.{jsx,css}
        ├── Craft.{jsx,css}
        ├── Related.{jsx,css}
        ├── Newsletter.{jsx,css}
        └── Footer.{jsx,css}
```
