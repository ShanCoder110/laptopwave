# LaptopWave — Design & Engineering Brief

## Brand Identity
- **Brand:** LaptopWave (`laptopwave.pk`)
- **Positioning:** Modern, specialized nationwide laptop storefront in Pakistan — engineered for trust, clarity, and instant WhatsApp-assisted purchasing.
- **Parent Trust Anchor:** Backed by **Shan Electronics**, Madina Market, Bhakkar, Punjab, Pakistan.
- **Phone / WhatsApp:** `0300 1753807` (`tel:+923001753807` / `https://wa.me/923001753807`).

## Design Inspirations & Synthesis
We studied four distinct hardware & regional e-commerce benchmarks to fuse global industrial-design craft with Pakistani buyer conversion patterns:

1. **Framework Computer (`frame.work`)**
   - *Takeaway:* Spec-forward honesty, clean modular grids, crisp technical badges, transparent repairability/condition breakdowns, and zero hype fluff.
2. **Teenage Engineering & Nothing Tech**
   - *Takeaway:* Architectural restraint, high-contrast neutral canvas (warm off-white paper/alabaster + deep ink charcoal), hairline 1px borders, monospaced technical metadata (`i7-1265U · 16GB · 512GB NVMe`), and confident whitespace.
3. **Apple Mac Store**
   - *Takeaway:* Generous product staging, scannable comparison hierarchy, clean category switching, and effortless spec drawers where every detail feels curated.
4. **Top Pakistani Laptop Leaders (PakLap, CZone, TechGlobe)**
   - *Takeaway:* Clear PKR pricing (`Rs 145,000`), instant WhatsApp order buttons with pre-filled model + price, explicit condition grading (`Grade A+ Imported` vs `Box-Pack New`), physical shop backing ("Backed by Shan Electronics · Madina Market, Bhakkar"), exact-unit video proof before dispatch, and 15-day checking warranty.

## Visual Direction (Impeccable Standard)
- **Palette (Light, Architectural Hardware Studio — NO dark-mode AI slop, NO purple/indigo gradients):**
  - Canvas / Surface: Warm Architectural Alabaster `#F7F7F5` & Pure Studio White `#FFFFFF`
  - Deep Ink / Primary Text: `#111214`
  - Muted Technical Ink: `#5A5F66`
  - Hairline Borders: `#E4E4E0`
  - Primary Accent (Signal Cobalt / Electric Slate): `#0F52BA` (used sparingly for active states, specs highlights, primary CTAs)
  - WhatsApp Conversion Accent: Crisp Emerald `#15803D` / `#16A34A` (dedicated to WhatsApp direct order actions)
  - Status Badges: Subtle tinted chips (`Grade A+ Imported`, `Box-Pack New`, `15-Day Warranty`)
- **Typography:**
  - Display / Headings: **Space Grotesk** or **Plus Jakarta Sans** (tight tracking `-0.03em`, crisp geometric authority)
  - Body / UI: **Inter** or **Plus Jakarta Sans**
  - Technical Specs & PKR Prices: **JetBrains Mono** (tabular numerals `tabular-nums` so PKR prices and RAM/SSD specs align cleanly)
- **Layout & Whitespace:**
  - Editorial split hero: bold value proposition + live featured flagship showcase + immediate trust strip (15-Day Checking Warranty · Exact-Unit WhatsApp Video · Original Charger · Nationwide 2–3 Day Delivery).
  - Clean sticky header with brand mark, quick nav (Catalog, Why LaptopWave, How It Works, FAQ), search trigger, cart drawer button with live badge, and direct WhatsApp CTA (`0300 1753807`).
  - Interactive catalog with instant search, Brand filter (All, Dell, HP, Lenovo, Apple, ASUS), Category pills (All, Business, Student, Gaming, MacBook, Workstation), Condition toggle (All, Grade A+ Imported, Box-Pack New), PKR Price Range filter, and Sort (Featured, Price: Low to High, Price: High to Low).
  - Product cards with clean studio photography (local assets in `/images/`), condition badge, crisp monospaced spec strip, PKR pricing, Quick View / Full Specs trigger, Add to Cart, and direct "Order on WhatsApp" button.
  - Full-detail **Product Spec Drawer / Modal** showing complete hardware telemetry (CPU, RAM, SSD, Display, GPU, Battery Health %, Condition Grade, Charger Included, Checking Warranty), plus "Request Exact-Unit Video on WhatsApp" and "Add to Cart".
  - **Slide-out Cart Drawer** with quantity controls, PKR subtotal, delivery estimate, and one-click **"Send Full Order on WhatsApp"** button that compiles every item, quantity, and PKR total into a pre-filled `https://wa.me/923001753807?text=...` message.
  - **Nationwide Trust & Verification Section:** "Exact-Unit Video Before Dispatch" 3-step visual flow (1. Pick Laptop → 2. Watch Your Exact Unit on WhatsApp → 3. Sealed Dispatch Across Pakistan in 2–3 Days), plus physical shop trust card for **Shan Electronics, Madina Market, Bhakkar, Punjab, Pakistan**.
  - **Buyer FAQ Accordion:** Transparent answers on Grade A+ imported standards, original charger guarantee, COD / token advance terms for nationwide courier, and 15-day checking warranty claims.
  - **Clean Footer:** Brand story, quick links, Shan Electronics Bhakkar address, clickable phone `0300 1753807`, WhatsApp link, and social placeholders for Facebook, Instagram, X, LinkedIn, TikTok.

## Technical Requirements
- **Stack:** Next.js 15/16 (App Router) + TypeScript + Tailwind CSS.
- **Zero broken images:** Use only verified local static images under `/public/images/` (all generated specifically for LaptopWave's studio aesthetic).
- **Responsive & Accessible:** Flawless on 390px mobile and 1440px desktop, semantic HTML, keyboard-accessible drawers/modals, zero console errors, clean `npx tsc --noEmit` and `npm run build`.
