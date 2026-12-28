# Al-Sham Sweets — Artisanal Arabic Sweets E-Commerce (Czech Republic)

A fast, lightweight, and modern storefront for an artisanal Levantine & Arabic pastry shop serving customers across the Czech Republic. Crafted with a warm Mediterranean palette—deep emerald green (`#064e3b`), warm gold accents (`#d97706`), and soft cream (`#fdfbf7`)—featuring studio photography, full trilingual support (`CZ`, `EN`, `AR` with automatic RTL), Czech delivery options, and an in-browser admin dashboard.

---

## Features

- **Multilingual Storefront (CZ / EN / AR + RTL)**: Instant language switcher in the header. Defaults to **Čeština (CZ)** for local Czech customers, with full **English (EN)** and **العربية (AR)** translations that dynamically switch document direction (`dir="rtl"`) and Arabic typography.
- **Czech Koruna & EUR Pricing**: Primary pricing in **CZK (Kč)** with live approximate **EUR (€)** conversion indicators.
- **Artisanal Product Catalog**:
  - Pre-seeded with realistic Arabic sweets: *Pistachio Baklava*, *Golden Cheese Knafeh*, *Date & Walnut Ma'amoul*, *Halawet El Jibn*, *Damascene Barazek*, *Royal Damascus Gift Box*, *Asawer Pistachio Bracelets*, and *Namoura Almond Cake*.
  - Real-time search across all three languages and category filters (*Pistachio Specials*, *Nut-Free*, *Vegan*, *Gift Boxes*).
  - Dynamic weight selector (**250g**, **500g**, **1kg**) with automatic price recalculation, piece-count estimates, and quick-view modal showing ingredients, allergens, and storage tips.
- **Slide-Over Cart & Czech Checkout Flow**:
  - Live cart drawer with quantity steppers, itemized subtotal, and a **Free Shipping progress bar** (free delivery across Czechia over **1 200 Kč**).
  - Local Czech shipping options: **Zásilkovna / Packeta** (Pick-up points & Z-BOX), **DPD Courier**, and free **Local Pick-up in Prague & Brno**.
  - Payment options: Online Card, **Cash on Delivery (Dobírka)**, and **Czech QR Bank Transfer**, followed by a printable order confirmation receipt.
- **Password-Protected In-Browser Admin Dashboard**:
  - Accessible via the footer button (default PIN: `2026`).
  - Sales KPI overview, incoming order tracking with live status updates, and full product management (add, edit prices/stock/descriptions/images, delete, or restore default catalog).
  - Persistent browser `localStorage` state for products, cart items, and orders.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Fonts**: Playfair Display, Plus Jakarta Sans, and Noto Sans Arabic

---

## Project Structure

The codebase is organized cleanly so payment gateways (e.g., Stripe / Comgate), authentication, or a backend database can be plugged in without rewriting UI components:

```text
├── .github/workflows/
│   └── deploy.yml                # Automatic GitHub Pages CI/CD workflow
├── public/
│   └── .nojekyll                 # Disables Jekyll processing on GitHub Pages
├── src/
│   ├── assets/images/            # Studio photography for hero & all products
│   ├── components/               # Modular UI components (Header, Hero, Cards, Cart, Checkout, Admin)
│   ├── data/seedProducts.ts      # Default catalog, shipping options, payment options, currency rates
│   ├── i18n/translations.ts      # Complete Czech, English, and Arabic translation dictionaries
│   ├── services/storage.ts       # Persistence abstraction (swap localStorage for REST/Firebase/SQL)
│   ├── types/index.ts            # Shared TypeScript interfaces for products, cart, and orders
│   ├── App.tsx                   # Main application shell and state coordination
│   ├── index.css                 # Tailwind CSS import and typography definitions
│   └── main.tsx                  # React DOM entry point
├── index.html                    # HTML entry point with SEO metadata & Google Fonts
└── vite.config.ts                # Vite configuration with relative base (`./`) for GitHub Pages
```

---

## Local Development

### Prerequisites

- **Node.js 20+** and **npm**

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:3000)
npm run dev

# 3. Type-check the codebase
npm run lint

# 4. Build for production (outputs to ./dist)
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Deploying to GitHub Pages

This repository is pre-configured for **GitHub Pages** out of the box:

- `vite.config.ts` uses `base: './'` so all JavaScript, CSS, and bundled product photos resolve cleanly under any repository subpath (`https://<username>.github.io/<repo-name>/`) or custom domain.
- `public/.nojekyll` is copied into `dist/` automatically to bypass Jekyll processing.
- `.github/workflows/deploy.yml` builds and publishes the site automatically whenever you push to `main`.

### Setup Steps on GitHub

1. Create a new repository on GitHub and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Al-Sham Sweets storefront"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Go to the **Actions** tab (or push a new commit to `main`) and wait ~1 minute for the **Deploy to GitHub Pages** workflow to finish.
5. Your live storefront will be published at:
   ```text
   https://<your-username>.github.io/<your-repo>/
   ```

### Using a Custom Domain (Optional)

If you connect a custom domain (e.g., `alshamsweets.cz`) in **Settings → Pages → Custom domain**, no Vite configuration changes are required—the relative `./` asset paths continue to work seamlessly.

---

## Admin Access & Production Notes

- **Default Admin PIN**: `2026` (located in `src/services/storage.ts`, accessible from the footer lock button).
- **Persistence**: Products, cart contents, and orders are currently saved in browser `localStorage`. Before taking live payments in production, replace `src/services/storage.ts` with a backend API/database, implement server-side authentication for the admin dashboard, and integrate a real payment gateway (such as Stripe, GoPay, or Comgate).

---

## License

MIT License — feel free to customize and extend for your pastry shop.
