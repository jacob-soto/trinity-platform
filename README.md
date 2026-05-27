# trinity-platform

The **Trinity Unified Web Portal — Owner Plane** is the supreme administrative
overlay for the Trinity ecosystem. While individual users interact with
isolated node views on standard ports, the Owner Portal aggregates
cross-tenant operations, cryptographic asset boundaries, and multi-port
orchestration into a single, accessible glass-pane.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Open <http://localhost:3000/> — the Owner Portal will load.

API routes:

- `GET /api/health` — boot health + identity enforcement check.
- `GET /api/manifest` — the parsed `owner-portal.v1.json` manifest.

## Architecture

The Owner Plane operates across three vectors:

| Port | Layer                           | Role                                  |
| ---- | ------------------------------- | ------------------------------------- |
| 3000 | Frontend (this app)             | Owner UI, telemetry rendering         |
| 8080 | System API / Core Services      | Stream ingestion, backend ops         |
| 443  | Secure Gateway                  | Extracellular transport, ADJ buffer   |

If the **System API on port 8080** drops mid-session, the Owner UI offloads
the queue to the secure gateway (Port 443) via the
**Asynchronous Delta Journal (ADJ)** until the primary pipeline is restored.
This is configured by `failoverStrategy.onPort8080Disconnect` in the manifest.

## Modules

The dashboard exposes four functional modules, each rendered as a Ring-tagged
section card:

- **Global Tenant Partition Matrix** *(Ring-0)* — live telemetry of every
  managed tenant portal: sync health, perimeter, last AI_RECON vector.
- **AI_RECON Configuration Matrix** *(Ring-1)* — region-scoped token budgets
  and fallback strategies for `@google/genai-sdk-proxy`. Server-side proxy
  is mandatory; no SDK keys ever ship to the client bundle.
- **Cryptographic & Boundary Isolation Vault** *(Ring-0)* — key inventory
  with rotation cadence tracking. Algorithms span Ed25519, RSA-4096,
  AES-256-GCM, and X25519. Keys older than their cadence are flagged
  `ROTATE NOW`.
- **Owner Portal Manifest (v1)** *(Ring-2)* — parsed JSON view of the current
  manifest with one-click clipboard copy.

The manifest itself is validated against `schemas/owner-portal.v1.json`.

## Accessibility (WCAG 2.2 AA)

The Owner Portal is built to WCAG 2.2 Level AA conformance:

- Skip-to-content link on first Tab.
- Single `<h1>` per page + a sane `<h2>` hierarchy for each module.
- Tenant matrix uses `<caption>`, `scope="col"`, and `scope="row"` for screen-reader friendly traversal.
- Region tabs in the AI_RECON matrix use `role="radiogroup"` + `aria-checked`; keyboard activation with `Enter` and `Space`.
- All interactive controls have a visible `:focus-visible` outline (`outline: 2px solid var(--accent)`).
- Status updates (active recon rule, manifest copy) are announced via `role="status"` / `aria-live="polite"` regions.
- Text-on-background ratios target ≥ 4.5:1 for body copy and ≥ 3:1 for UI accents on `#050505` / `#15171c`.

## Testing

Cross-browser end-to-end coverage via Playwright (Chromium, Firefox, WebKit):

```bash
npm run test:e2e:install   # one-time browser/system-dep install
npm run test:e2e           # runs the full matrix
```

The suite covers KPI rendering, the tenant matrix, the AI_RECON keyboard
interactions, manifest copy-to-clipboard, the skip-link, and both API
endpoints.

## Typecheck

```bash
npm run typecheck
```
