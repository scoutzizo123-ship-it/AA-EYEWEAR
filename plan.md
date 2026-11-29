# AA EYEWEAR implementation plan

## Product approach

AA EYEWEAR will be a premium, mobile-first Moroccan eyewear storefront built in the initialized React/Express/tRPC/Drizzle project. The first release will keep product browsing, cart state, checkout, WhatsApp ordering, localized UI copy, and owner-editable product/order data in one cohesive experience. Sample catalog data and business placeholders will be explicit and easy to replace.

The frontend uses Wouter routes and reusable React components. LocalStorage keeps the customer cart persistent across refreshes. The backend adds Drizzle tables and tRPC procedures for products, settings, and orders so the owner can evolve the catalog without rewriting the UI. The checkout creates an order record when the database is available and always prepares a correctly formatted WhatsApp message using editable settings. No payment integration or technical eyewear claims will be fabricated.

## Design

Three candidate directions:

- **Noir Editorial** — 0.07 probability: monochrome fashion editorial with oversized type, hard crop photography, and gallery pacing.
- **Soft Modernist** — 0.06 probability: quiet ivory surfaces, brushed-silver details, and calm product-first spacing.
- **Chrome After Dark** — 0.04 probability: black, white, silver and a restrained cobalt accent with cinematic eyewear photography.

Chosen direction: **Noir Editorial**.

### Design movement

Contemporary fashion editorial meets modern Moroccan boutique commerce: restrained, high-contrast, and tactile rather than template-like.

### Core principles

1. Let the eyewear and negative space lead; interface chrome stays quiet.
2. Use sharp hierarchy and short copy so the store feels confident, not crowded.
3. Make every shopping action reachable in one thumb movement on mobile.
4. Pair black/white structure with brushed silver rules and a small electric-blue signal color for live states.

### Color philosophy

Black anchors the brand and gives products an editorial stage. White and soft grey make the browsing surface feel considered and accessible. Silver acts as the material cue for hardware and eyewear. A small cobalt-blue signature state is reserved for links, selected filters and interactive focus, making the ownable accent easy to recognize without introducing visual noise.

### Layout paradigm

A scrolling editorial rail rather than a conventional centered grid: an asymmetric hero, horizontal category links, product cards with variable image crops, and full-bleed story bands that interrupt the catalog rhythm.

### Signature elements

- A large AA monogram drawn as a compact double-A ligature in a square mark.
- Thin silver rules and numbered section labels (01, 02, 03) used as navigation anchors.
- The floating “Order on WhatsApp” action, always close to the customer on mobile.

### Interaction philosophy

Interactions are direct and tactile: cards reveal a quick add affordance, filters are pills with obvious selected states, and cart/checkout stays in a single understandable flow. Microcopy should feel like a stylist, not a salesperson.

### Animation

Use short 180–260ms ease-out transitions. Images should subtly scale 1.02 on hover, panels should rise 8px when entering, and cart changes should use a small count transition. Avoid loops and decorative motion that competes with product photography. Respect reduced-motion preferences.

### Typography system

Use a high-contrast serif display face for editorial headlines and a clean geometric sans for UI and product details. Headings are uppercase with deliberate tracking; body copy is compact and left aligned. Fallbacks remain system-safe for fast loading.

### Brand essence

AA EYEWEAR is accessible Moroccan fashion eyewear for people who want a sharper point of view without the luxury markup. Personality: composed, confident, magnetic.

### Brand voice

Headlines are declarative and short. CTAs are active and specific. Microcopy is warm but never gushy.

Example lines: “A sharper point of view.” / “Find the frame that stays with you.”

### Wordmark & logo

Use a custom AA monogram built from two interlocking angled A forms inside a thin square outline, paired with the wordmark “AA EYEWEAR” in tracked uppercase sans. The monogram should work alone as the mobile mark and favicon concept.

### Signature brand color

Cobalt signal blue `#3157D5`, used only for active states, links and the occasional editorial eyebrow against the black/white/silver base.

## Main structure

- `client/src/App.tsx`: route map and shared shell.
- `client/src/pages/Storefront.tsx`: home, shop, product detail, about, contact, cart and checkout views.
- `client/src/components/`: navigation, product card, drawer, buttons, footer and shared storefront sections.
- `client/src/lib/store.ts`: sample data, settings, cart persistence, formatting and WhatsApp message helpers.
- `drizzle/schema.ts`: products, settings, orders and order items.
- `server/db.ts`: product/order/settings queries.
- `server/routers.ts`: public catalog and order procedures.
- `client/public/manus-routes.json`: complete route manifest for the storefront.

## Implementation constraints

Use only sample product content that does not claim UV protection, materials, certifications or technical specifications. Use placeholder WhatsApp, Instagram and delivery settings with visible “edit before launch” cues. Keep payment as cash on delivery only. Use accessible labels, keyboard-friendly controls and responsive layouts. Add metadata, canonical-friendly URLs and alt text for product imagery.
