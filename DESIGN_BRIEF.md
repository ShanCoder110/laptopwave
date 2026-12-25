# LaptopWave V2 — Design & Full-Stack Brief (Volt Reference + Supabase + Admin)

## Visual Identity (Match Attached Reference Screenshot Closely)
- **Brand:** LaptopWave (`laptopwave.pk`) — Backed by **Shan Electronics**, Madina Market, Bhakkar, Punjab, Pakistan.
- **Phone / WhatsApp:** `0300 1753807` (`tel:+923001753807`, `https://wa.me/923001753807`).
- **Exact Color Palette (Pure White + Jet Black + Electric Lime — NO beige, NO blue accent):**
  - Page Canvas: Pure White `#FFFFFF`
  - Studio Cards / Category Tiles: Cool Light Grey `#F3F4F6` / `#F5F6F8`
  - Primary Accent (Electric Lime / Volt): `#C6F806` (hover `#B4E600`)
  - Soft Trust Strip Background: Pale Lime `#EFFDD4`
  - Primary Ink: Jet Black `#0A0A0B`
  - Muted Ink: Slate Zinc `#52525B`
  - Hairline Borders: `#E5E7EB`
- **Typography:**
  - Bold tight geometric sans-serif (**Plus Jakarta Sans** / **Space Grotesk** 700–800 with tight tracking `-0.035em` for headlines like **"Level up your laptop."**, **"Shop by use"**, **"Featured laptops"**, **"Find your match."**)
  - Crisp body sans (**Inter** / **Plus Jakarta Sans**)
  - Tabular numerals (`tabular-nums`) for PKR pricing (`Rs 149,500`).

## Storefront Layout (Mirroring the Reference Screenshot)
1. **Clean Single-Row White Navbar:**
   - Left: Electric-lime wave/bolt icon + bold **LaptopWave** wordmark
   - Center: `Laptops`, `Gaming`, `Deals`, `Compare`
   - Right: Rounded pill search input (`Search laptops...`), Wishlist/Bag icon with live cart count badge, and compact WhatsApp `0300 1753807` action.
2. **Full-Bleed Studio Hero Banner:**
   - Uses `/images/v2-hero.jpg` (sleek silver-white gradient studio backdrop with floating angled laptop glowing with an electric-lime wave on the right).
   - Left overlay: Ultra-bold black headline **"Level up your laptop."**, crisp subtitle **"Power for work, study and play — tested & delivered across Pakistan."**, pill electric-lime CTA **`Shop laptops →`**, plus subtle WhatsApp `0300 1753807` link.
3. **Soft Pale-Lime Trust Strip (`#EFFDD4`, rounded-2xl, 4 columns with hairline vertical dividers):**
   - `Nationwide Delivery` (2–3 days across Pakistan)
   - `15-Day Warranty` (Checking warranty)
   - `Exact-Unit Video` (WhatsApp video before dispatch)
   - `WhatsApp Support` (`0300 1753807`)
4. **"Shop by use" 4-Card Category Grid:**
   - 4 rounded `#F3F4F6` cards: **Gaming** (`/images/v2-gaming.jpg`), **Business** (`/images/v2-business.jpg`), **Student** (`/images/v2-student.jpg`), **Creator** (`/images/v2-creator.jpg`). Clicking filters the catalog smoothly.
5. **"Featured laptops" 4-Column Product Grid + Full Filterable Catalog:**
   - Clean white rounded cards (`rounded-2xl border border-[#E5E7EB]`) with top-right wishlist heart button, crisp studio laptop image on `#F3F4F6` inner stage, bold title, concise spec line (`Intel Core i7 · 16GB RAM · 512GB SSD`), bold PKR price (`Rs 149,500`) bottom-left, and **signature circular electric-lime `+` quick-add button** (`#C6F806`) bottom-right!
   - Full filter bar for the complete catalog (Category, Brand, Condition: `Grade A+ Imported` / `Box-Pack New`, Deals toggle, Price Range PKR, Search, Sort).
   - Clicking a card opens a rich **Product Detail Drawer** (full specs, condition, battery health, original charger badge, "Add to Compare", "Request Exact-Unit Video on WhatsApp", "Order on WhatsApp", "Add to Cart").
6. **Luminous Lime-Gradient "Find your match." Banner:**
   - Full-width rounded banner with vibrant lime gradient (`#E8FF99` -> `#C6F806` -> `#D9FF66`), ultra-bold black **"Find your match."**, electric-lime pill CTA **`Compare laptops →`** (opens a real interactive side-by-side **Compare Laptops** modal/drawer comparing 2–3 laptops across CPU, RAM, SSD, GPU, Display, Battery, Condition, and PKR Price!), and dual angled laptop visuals on the right.
7. **Cart & Order Checkout Drawer:**
   - Live cart with quantity controls, PKR subtotal, optional quick-order form (Name, Phone, City, Address) that saves the order to Supabase (`POST /api/orders`) AND opens a pre-filled WhatsApp summary to `0300 1753807`!
8. **Nationwide Trust & Shan Electronics Section + FAQ + Clean Footer:**
   - 3-step ordering flow, physical shop verification (**Shan Electronics · Madina Market, Bhakkar, Punjab, Pakistan · 0300 1753807**), FAQ accordion, and clean footer with Admin link (`/admin`) and social badges (`@laptopwavepk`).

## Supabase Backend & Full-Featured Admin Panel (`/admin`)
- **Database:** Uses `@supabase/supabase-js` with cleanly prefixed tables `lw_products` and `lw_orders` (NEVER touching any existing tables in the project). Includes `supabase/schema.sql` and `supabase/seed.sql`.
- **Graceful Fallback:** If Supabase tables aren't created yet or env vars are absent during static build, seamlessly falls back to curated seed data (12+ realistic Pakistani market laptops in PKR) so the site always renders 100% cleanly, while reading/writing live to Supabase whenever configured!
- **Admin Authentication (`/admin/login` & `/api/admin/auth`):**
  - Password login validated against `process.env.SHAN_ADMIN_PASSWORD` (with HMAC-SHA256 signed HTTP-only cookie `lw_admin_session`).
- **Admin Dashboard (`/admin`, matching white + black + electric-lime aesthetic):**
  - KPI cards: Total Laptops, In Stock, Featured, Active Deals, Total Orders.
  - **Products Manager:** Searchable/filterable table, **Add New Laptop** modal, **Edit Laptop**, **Delete Laptop**, one-click toggles for `In Stock`, `Featured`, and `Deal`, plus Cloudinary signed image upload (`/api/admin/cloudinary/sign`, modeled after `shan-electronics`) OR local studio image picker / URL input.
  - **Orders & Inquiries Manager:** Table of customer orders/WhatsApp inquiries with status dropdown (`Pending`, `Video Sent`, `Confirmed`, `Dispatched`, `Delivered`, `Cancelled`), customer phone/city, itemized laptops, and PKR total.
