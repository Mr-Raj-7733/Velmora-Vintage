# Velmora Vintage — Interactive Portfolio Prototype

A frontend-only showcase of the Velmora Vintage B2B wholesale apparel platform. All data is
sample data; there is no backend, database, or third-party service involved.

## What's inside

- **Storefront** — hero, product catalog, curated bundles, shipping carriers (DHL, UPS, FedEx,
  DPD, TNT) and payment methods (Western Union, MoneyGram, Payoneer, Remitly, Revolt), plus an
  interactive wholesale inquiry modal.
- **Admin demo** — flip between the CLIENT and OWNER dashboards with the floating
  "Switch to Admin Demo" pill: key stats, sales overview, orders, inventory, collapsible forms,
  simulated device-image upload (persisted in `localStorage`) and a "Reset Demo Data" action.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # output in dist/
npm run preview
```

## Stack

React 19, Vite 8, TypeScript, Tailwind CSS 4, lucide-react, motion.

> Interactive portfolio prototype — sample data only.
