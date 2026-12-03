# Project memory

## Product intent & audience

- **Orlevan** — boutique e-commerce storefront selling quilted card holders at 250 MAD.
- Ordering happens via WhatsApp (floating order button; no traditional checkout inferred).
- Audience: fashion-conscious buyers; shop emphasizes luxury/boutique feel.

## Brand personality & voice

- Elegant, editorial, cinematic tone; Moroccan-luxury boutique vibe (pricing in MAD).

## Visual design & UX direction

- Dark, cinematic hero photo with large animated headline; scrolling marquee band.
- Collection of five colors: rose, beige, noir, camel, bordeaux — product cards with quick-view and wishlist buttons.
- Editorial storytelling sections (e.g., camel color feature), gift-box note.
- Product detail page per item.
- Multi-language interface support.

## Decisions, constraints & rationale

- Stack: Vite + React.
- Initial `npm install` failed (npm peer-dependency resolution bug); fixed by clearing stale install state and reinstalling. Build verified clean.
- WhatsApp used as the ordering channel rather than an in-app cart/checkout.

## Open questions & assumptions

- Whether checkout should stay WhatsApp-only or add other payment/ordering flows.
- Stock/inventory management, shipping, and payment methods not yet observed.
- Language list for the multi-language interface unknown.