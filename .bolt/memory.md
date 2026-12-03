# Project memory

## Product intent & audience

- ORLEVAN: luxury e-commerce site (existing, imported from GitHub). Development continues incrementally — no rebuilds, no out-of-scope changes.
- Catalog: 5 products (rose, beige, noir, camel, bordeaux porte-cartes), local images, single price (250 MAD) defined in a central config file (with WhatsApp number and social links).
- Audience: French/English/Arabic-speaking luxury shoppers; trilingual dictionary (FR/EN/AR with RTL for Arabic) drives all visible text.
- Checkout is via pre-filled WhatsApp order messages; no server-side orders yet.

## Brand personality & voice

- Luxury, refined, minimal; champagne/gold palette with elegant serif accents (Cormorant Garamond / Jost / Tajawal fonts).

## Visual design & UX direction

- TanStack Start (React 19), file-based routing: home page + one product page per color, shared root layout with header, footer, cart drawer, quick view, WhatsApp float button, toasts.
- Tailwind 4 styling with custom CSS animations: reveal, parallax, marquee, page transitions.

## Decisions, constraints & rationale

- Preserve all existing products, images, branding, components, and working functionality; implement user instructions one at a time, test, and avoid regressions.
- Shop context (cart, wishlist, language, quick view) is shared across header, product pages, cart; wishlist and language persist in localStorage.
- All text flows through the translation dictionary; contact details and price live only in the config file; animations reuse existing CSS classes (per project docs).
- Supabase database is available if real persistence is needed (e.g., orders beyond WhatsApp, admin editor) — propose only when it fits instructions.

## Open questions & assumptions

- Product data is assumed to live in a single config file alongside contact info (per assistant's codebase read).
- Whether future orders should move from WhatsApp to Supabase-backed persistence is undecided; awaiting user direction.