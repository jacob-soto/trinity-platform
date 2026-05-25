# Trinity Platform

Headless commerce orchestration layer that decouples checkout from
fulfillment. Routes line items from a single order to specialized
global manufacturing APIs based on category (custom apparel →
Printful, multi-vendor → Order Desk, 3D / CNC / injection molding →
Shapeways).

## Architecture

```
                ┌─────────────────────┐
                │  Frontend (Next.js) │
                └──────────┬──────────┘
                           │  POST /api/checkout
                           ▼
              ┌────────────────────────────┐
              │  MedusaJS commerce engine  │  ◄── cart, orders, billing
              │  (lib/medusa.ts)           │
              └────────────────────────────┘
                           │  order.items[*]
                           ▼
              ┌────────────────────────────┐
              │  Logistics router          │  ◄── per-item category
              │  (lib/logistics/index.ts)  │
              └────────┬─────────┬─────────┘
                       │         │         │
                       ▼         ▼         ▼
                   Printful  Order Desk  Shapeways
                   (apparel) (multi)     (3D/CNC)
```

## Quick start

```bash
pnpm install
cp .env.example .env.local
# Fill in MEDUSA_BACKEND_URL and at least one fulfillment provider key.
pnpm dev
```

## Endpoints

- `POST /api/checkout` — completes a Medusa order, then routes line
  items to the correct manufacturing API based on `item.category`.
  See `app/api/checkout/route.ts`.

## Adding a fulfillment provider

1. Create a client wrapper under `lib/logistics/<provider>.ts` that
   exposes a `routeTo<Provider>(order)` function.
2. Register it in the category switch inside `lib/logistics/index.ts`.
3. Add the provider's required env vars to `.env.example`.

## Why not just use Shopify?

Shopify is great for storefronts but couples checkout, inventory, and
fulfillment tightly. Trinity assumes the catalog can be spread across
multiple manufacturing networks with very different SLAs (apparel
print-on-demand vs. 3D-printed hard goods vs. cut-and-sew), so we
keep checkout (Medusa) decoupled from fulfillment (multiple APIs).

## Status

Scaffold. Provider clients are stubbed — they return the request shape
they would send but do not actually hit the upstream APIs until you
fill in `.env.local` and replace the `// TODO:` markers with real
fetch calls (or swap in the official SDK).
