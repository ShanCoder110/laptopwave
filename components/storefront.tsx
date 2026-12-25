"use client";

import Image from "next/image";
import { ArrowRight, Headphones, Heart, Plus, Search, ShieldCheck, ShoppingBag, Truck, Video } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { categories, conditions, type Laptop, phone, pkr, useCases } from "../lib/catalog";
import { cartItems, changeQuantity, readCart, readServerCart, subscribeCart } from "../lib/cart";
import { BuyerGuide, Footer } from "./buyer-guide";
import { CartDrawer, CompareDrawer, ProductDrawer, WishlistDrawer } from "./drawers";
import { ChatLink, WhatsAppIcon, Wordmark } from "./identity";
import { ProductImage } from "./product-image";
import { readWishlist, subscribeWishlist, toggleSaved, wishlistIds } from "../lib/wishlist";

const trust = [
  { icon: Truck, label: "Nationwide Delivery", detail: "2–3 days across Pakistan" },
  { icon: ShieldCheck, label: "15-Day Warranty", detail: "Checking warranty" },
  { icon: Video, label: "Exact-Unit Video", detail: "WhatsApp video before dispatch" },
  { icon: Headphones, label: "WhatsApp Support", detail: phone },
];

const defaultFilters = { query: "", brand: "", category: "", condition: "", deals: false, min: "", max: "", sort: "featured" };
type Panel = { type: "product"; laptop: Laptop } | { type: "compare" | "cart" | "wishlist" } | null;

function ProductCard({ laptop, saved, onSave, onOpen, onAdd }: {
  laptop: Laptop; saved: boolean; onSave: () => void; onOpen: () => void; onAdd: () => void;
}) {
  return (
    <article className="product-card">
      <div className="product-stage">
        <button type="button" className="product-photo" onClick={onOpen} aria-label={`View specs for ${laptop.name}`}>
          <ProductImage src={laptop.image_url} category={laptop.category} alt={`${laptop.name} studio reference`} />
        </button>
        <button type="button" className="card-heart" aria-label={`Save ${laptop.name}`} aria-pressed={saved} onClick={onSave}><Heart size={22} fill={saved ? "currentColor" : "none"} /></button>
      </div>
      <div className="product-body">
        <h3><button type="button" onClick={onOpen}>{laptop.name}</button></h3>
        <p className="product-specs">{laptop.short_specs}</p>
        <div className="product-bottom">
          <div>
            {laptop.is_deal && laptop.original_price_pkr !== null && laptop.original_price_pkr > laptop.price_pkr && <del>{pkr(laptop.original_price_pkr)}</del>}
            <strong className="price">{pkr(laptop.price_pkr)}</strong>
          </div>
          <button type="button" className="quick-add" aria-label={`Add ${laptop.name} to cart`} disabled={!laptop.in_stock} onClick={onAdd}><Plus size={23} strokeWidth={2.5} /></button>
        </div>
        {!laptop.in_stock && <small className="muted">Out of stock</small>}
      </div>
    </article>
  );
}

export default function Storefront({ laptops, demoCatalog, catalogUnavailable }: {
  laptops: Laptop[]; demoCatalog: boolean; catalogUnavailable: boolean;
}) {
  const [filters, setFilters] = useState(defaultFilters);
  const [panel, setPanel] = useState<Panel>(null);
  const [compare, setCompare] = useState<string[]>([]);
  const cartSnapshot = useSyncExternalStore(subscribeCart, readCart, readServerCart);
  const wishlistSnapshot = useSyncExternalStore(subscribeWishlist, readWishlist, () => "[]");
  const saved = wishlistIds(wishlistSnapshot);
  const savedLaptops = laptops.filter(({ id }) => saved.includes(id));
  const items = cartItems(cartSnapshot, laptops);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const brands = [...new Set(laptops.map(({ brand }) => brand))].sort();
  const merchandising = [...laptops].sort((a, b) => Number(b.featured) - Number(a.featured));
  const featured = merchandising.filter(({ featured }) => featured).slice(0, 4);
  const terms = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = merchandising.filter((laptop) => {
    const searchable = [laptop.name, laptop.brand, laptop.cpu, laptop.ram, laptop.storage, laptop.gpu, laptop.category].join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term)) &&
      (!filters.brand || laptop.brand === filters.brand) &&
      (!filters.category || laptop.category === filters.category) &&
      (!filters.condition || laptop.condition === filters.condition) &&
      (!filters.deals || laptop.is_deal) &&
      (!filters.min || laptop.price_pkr >= Number(filters.min)) &&
      (!filters.max || laptop.price_pkr <= Number(filters.max));
  });
  if (filters.sort === "price-asc") visible.sort((a, b) => a.price_pkr - b.price_pkr);
  if (filters.sort === "price-desc") visible.sort((a, b) => b.price_pkr - a.price_pkr);
  if (filters.sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name));

  function update<K extends keyof typeof filters>(key: K, value: typeof filters[K]) {
    setFilters((previous) => ({ ...previous, [key]: value }));
  }

  function browse(next: Partial<typeof filters> = {}) {
    setFilters({ ...defaultFilters, ...next });
    const target = document.getElementById("catalog");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView();
  }

  function add(laptop: Laptop) {
    changeQuantity(laptop, 1);
    setPanel({ type: "cart" });
  }

  function openCompare() {
    if (!compare.some(Boolean)) setCompare(merchandising.slice(0, 2).map(({ id }) => id));
    setPanel({ type: "compare" });
  }

  function addCompare(id: string) {
    if (!compare.includes(id)) {
      const next = [...compare];
      const slot = Array.from({ length: 3 }, (_, index) => index).find((index) => !next[index]);
      next[slot ?? 2] = id;
      setCompare(next);
    }
    setPanel({ type: "compare" });
  }

  const close = () => setPanel(null);
  const view = (laptop: Laptop) => setPanel({ type: "product", laptop });
  const card = (laptop: Laptop) => <ProductCard key={laptop.id} laptop={laptop} saved={saved.includes(laptop.id)} onSave={() => toggleSaved(laptop.id)} onOpen={() => view(laptop)} onAdd={() => add(laptop)} />;

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Wordmark />
          <nav className="header-nav" aria-label="Main navigation">
            <a href="#catalog" onClick={(event) => { event.preventDefault(); browse(); }}>Laptops</a>
            <a href="#catalog" onClick={(event) => { event.preventDefault(); browse({ category: "Gaming" }); }}>Gaming</a>
            <a href="#catalog" onClick={(event) => { event.preventDefault(); browse({ deals: true }); }}>Deals</a>
            <button type="button" onClick={openCompare}>Compare</button>
          </nav>
          <form className="header-search" role="search" onSubmit={(event) => { event.preventDefault(); browse({ query: filters.query }); }}>
            <button aria-label="Submit laptop search"><Search size={21} /></button>
            <input type="search" aria-label="Search laptops" placeholder="Search laptops..." value={filters.query} onChange={(event) => update("query", event.target.value)} />
          </form>
          <div className="header-actions">
            <button type="button" className="icon-button header-wishlist" aria-label={`Open wishlist, ${savedLaptops.length} saved`} onClick={() => setPanel({ type: "wishlist" })}><Heart size={23} />{savedLaptops.length > 0 && <span className="cart-count">{savedLaptops.length}</span>}</button>
            <button type="button" className="icon-button" aria-label={`Open cart, ${count} items`} onClick={() => setPanel({ type: "cart" })}><ShoppingBag size={25} /><span className="cart-count">{count}</span></button>
            <ChatLink className="header-chat" aria-label={`WhatsApp ${phone}`}><WhatsAppIcon /><span>{phone}</span></ChatLink>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <Image className="hero-image" src="/images/v2-hero.jpg" alt="" fill preload sizes="100vw" />
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">Level up<br />your laptop.</h1>
              <p>Power for work, study and play — tested &amp; delivered across Pakistan.</p>
              <div className="hero-actions">
                <a href="#catalog" className="button button-primary" onClick={(event) => { event.preventDefault(); browse(); }}>Shop laptops <ArrowRight /></a>
                <ChatLink className="hero-chat"><WhatsAppIcon size={17} /> WhatsApp <span>{phone}</span></ChatLink>
              </div>
            </div>
          </div>
        </section>

        <div className="container storefront-content">
          <ul className="trust-strip">
            {trust.map(({ icon: Icon, label, detail }) => <li key={label}><Icon aria-hidden="true" /><div><strong>{label}</strong><span>{detail}</span></div></li>)}
          </ul>

          <section className="merch-section" aria-labelledby="use-title">
            <h2 id="use-title">Shop by use</h2>
            <div className="category-grid">
              {useCases.map(({ name, image }) => <button className="category-card" key={name} onClick={() => browse({ category: name })}>
                <span className="category-image"><Image src={image} alt="" fill sizes="(max-width: 640px) 46vw, 25vw" /></span>
                <strong>{name}</strong>
              </button>)}
            </div>
          </section>

          {featured.length > 0 && <section className="merch-section featured" aria-labelledby="featured-title">
            <div className="section-bar"><div><h2 id="featured-title">Featured laptops</h2>{demoCatalog && <p className="featured-note muted">Demo inventory</p>}</div><a className="text-link" href="#catalog" onClick={(event) => { event.preventDefault(); browse(); }}>View all laptops <ArrowRight size={19} /></a></div>
            <div className="product-grid">{featured.map(card)}</div>
          </section>}

          <section className="compare-banner" aria-labelledby="compare-title">
            <div className="compare-art" aria-hidden="true">
              <svg width="0" height="0" className="studio-filter" focusable="false">
                <defs>
                  <clipPath id="creator-studio-contour" clipPathUnits="objectBoundingBox">
                    <path d="M0.0958,0.7333 0.1062,0.7139 0.3167,0.5639 0.3583,0.1056 0.3625,0.0917 0.3750,0.0833 0.8708,0.1361 0.8771,0.1500 0.8771,0.1722 0.8250,0.6750 0.8208,0.6944 0.8104,0.7139 0.6271,0.8972 0.6167,0.9028 0.6062,0.9028 0.1062,0.7528 0.0979,0.7500Z" />
                  </clipPath>
                  <filter id="studio-matte" colorInterpolationFilters="sRGB">
                    <feColorMatrix in="SourceGraphic" type="matrix"
                      values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -.2126 -.7152 -.0722 0 1" />
                    <feComponentTransfer result="matte">
                      <feFuncA type="table" tableValues="0 0 .03 .78 1 1 1 1 1" />
                    </feComponentTransfer>
                    <feComposite in="SourceGraphic" in2="matte" operator="in" />
                  </filter>
                </defs>
              </svg>
              <span><Image src="/images/v2-gaming.jpg" alt="" fill sizes="(max-width: 720px) 62vw, 33vw" /></span>
              <span><Image src="/images/v2-creator.jpg" alt="" fill sizes="26vw" /></span>
            </div>
            <div className="compare-copy"><h2 id="compare-title">Find your match.</h2><button className="button button-primary" onClick={openCompare}>Compare laptops <ArrowRight size={20} /></button></div>
          </section>

          <section className="catalog merch-section" id="catalog" aria-labelledby="catalog-title" tabIndex={-1}>
            <div className="section-bar"><h2 id="catalog-title">All laptops</h2><span className="muted" role="status">{visible.length} {visible.length === 1 ? "laptop" : "laptops"}</span></div>
            {demoCatalog && <p className="catalog-note muted" role={catalogUnavailable ? "status" : undefined}>
              {catalogUnavailable ? "Live inventory is temporarily unavailable." : "Demo catalog."} Confirm pricing, stock and exact-unit details with Shan Electronics on WhatsApp.
            </p>}
            <div className="filter-panel">
              <label>Search<input type="search" placeholder="Model, brand or specs" value={filters.query} onChange={(event) => update("query", event.target.value)} /></label>
              <label>Brand<select value={filters.brand} onChange={(event) => update("brand", event.target.value)}><option value="">All brands</option>{brands.map((value) => <option key={value}>{value}</option>)}</select></label>
              <label>Category<select value={filters.category} onChange={(event) => update("category", event.target.value)}><option value="">All categories</option>{categories.map((value) => <option key={value}>{value}</option>)}</select></label>
              <label>Condition<select value={filters.condition} onChange={(event) => update("condition", event.target.value)}><option value="">All conditions</option>{conditions.map((value) => <option key={value}>{value}</option>)}</select></label>
              <fieldset className="price-filter"><legend>Price range (PKR)</legend><div><input type="number" min="0" placeholder="Min" aria-label="Minimum price PKR" value={filters.min} onChange={(event) => update("min", event.target.value)} /><input type="number" min="0" placeholder="Max" aria-label="Maximum price PKR" value={filters.max} onChange={(event) => update("max", event.target.value)} /></div></fieldset>
              <label>Sort<select value={filters.sort} onChange={(event) => update("sort", event.target.value)}><option value="featured">Featured first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A–Z</option></select></label>
              <div className="filter-bottom"><label className="check-label"><input type="checkbox" checked={filters.deals} onChange={(event) => update("deals", event.target.checked)} />Deals only</label><button type="button" className="text-link" onClick={() => setFilters(defaultFilters)}>Clear filters</button></div>
            </div>
            {visible.length ? <div className="product-grid">{visible.map(card)}</div> : <div className="empty-state"><h3>No laptops found</h3><p>Try another search or clear your filters.</p><button className="button button-primary" onClick={() => setFilters(defaultFilters)}>Show all laptops</button></div>}
          </section>
        </div>
        <BuyerGuide />
      </main>
      <Footer />

      {panel?.type === "product" && <ProductDrawer key="product" laptop={panel.laptop} onClose={close} onAdd={add} onCompare={() => addCompare(panel.laptop.id)} comparing={compare.includes(panel.laptop.id)} />}
      {panel?.type === "cart" && <CartDrawer key="cart" items={items} onClose={close} />}
      {panel?.type === "compare" && <CompareDrawer key="compare" laptops={laptops} ids={compare} onChange={setCompare} onClose={close} />}
      {panel?.type === "wishlist" && <WishlistDrawer key="wishlist" laptops={savedLaptops} onClose={close} onView={view} onRemove={toggleSaved} />}
    </div>
  );
}
