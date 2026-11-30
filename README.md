# Aaadore Aaakhore (আদরে আখরে) — WhatsApp storefront

Static front end (HTML + CSS + vanilla JS). No build step, no dependencies. Open `index.html` or host the folder anywhere (Netlify, GitHub Pages, Firebase Hosting, any cPanel).

## 1. Before going live
Edit **`assets/js/config.js`**:
- `whatsappNumber` — your business number, digits only, with country code (e.g. `919876543210`)
- `displayPhone`, `email`, `instagramUrl`

## 2. Structure
```
index.html                 Page markup (semantic sections + SVG icon sprite)
assets/
  css/
    tokens.css             Design tokens: colours, type, spacing, motion
    base.css               Reset, element defaults, utilities
    components.css         Buttons, cards, drawer, modal, toast, accordion
    layout.css             Header, hero, sections, footer, responsive rules
  js/                      Classic scripts sharing one namespace (window.AA)
    config.js              Business details
    data.js                Categories + product catalogue
    i18n.js                English / বাংলা dictionary + switcher
    art.js                 Placeholder product artwork (SVG) generator
    whatsapp.js            wa.me links + order message builder
    cart.js                Enquiry basket (localStorage)
    catalog.js             Filters, search, sort, product grid
    ui.js                  Header, drawer, quick-view modal, FAQ, toast
    main.js                Bootstrap
  img/logo.jpg             Brand logo
```

## 3. Adding / editing products
Add an object to `AA.products` in `assets/js/data.js`. Use a real photo with `image: "assets/img/my-saree.jpg"`; without it, an illustrative SVG is generated. Prices (₹) and all product copy are placeholders — replace with your own.

## 4. Editing text
All visible text lives in `assets/js/i18n.js` (English + Bengali). The sample testimonials are labelled “Sample customer” — swap in real ones or delete that section.

## 5. How ordering works
Product → **Order on WhatsApp** opens `wa.me` with a pre-written message (item, code, qty, price). The basket combines multiple items plus name/city/note into one message. No payment is taken on the site.
