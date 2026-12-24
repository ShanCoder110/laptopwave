"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, MapPin, Menu, Plug, Search, ShieldCheck, ShoppingBag, SlidersHorizontal, Truck, Video, X } from "lucide-react";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { brands, categories, conditions, featured, laptops, type Laptop, phone, pkr, productChat } from "../lib/catalog";
import { cartItems, changeQuantity, parseCart, readCart, readServerCart, subscribeCart } from "../lib/cart";
import { BuyerGuide, Footer, navigation } from "./buyer-guide";
import { CartDrawer, ProductDrawer } from "./drawers";
import { ChatLink, WhatsAppIcon, Wordmark } from "./identity";

const ranges = [
  { label: "All prices", option: "all", low: 0, high: Infinity },
  { label: "Under Rs 100k", option: "under-100", low: 0, high: 100000 },
  { label: "Rs 100k–180k", option: "100-180", low: 100000, high: 180000 },
  { label: "Rs 180k–300k", option: "180-300", low: 180000, high: 300000 },
  { label: "Rs 300k+", option: "300-plus", low: 300000, high: Infinity },
];

const trust = [
  { icon: ShieldCheck, label: "15-Day Checking Warranty", detail: "Time to test your laptop" },
  { icon: Video, label: "Exact-Unit Video", detail: "See your unit on WhatsApp" },
  { icon: Plug, label: "Original Charger", detail: "Included with every laptop" },
  { icon: Truck, label: "Nationwide Delivery", detail: "2–3 days across Pakistan" },
];

function ProductCard({ laptop, onView, onAdd }: {
  laptop: Laptop;
  onView: (laptop: Laptop) => void;
  onAdd: (laptop: Laptop) => void;
}) {
  return (
    <article className="product-card">
      <button type="button" className="product-photo" onClick={() => onView(laptop)} aria-label={`View full specs for ${laptop.name}`}>
        <Image src={laptop.image} alt={`${laptop.brand} laptop studio reference`} width={1152} height={864} />
        <span className={`condition ${laptop.condition === "Box-Pack New" ? "condition-new" : ""}`}>{laptop.condition}</span>
        <span className="photo-arrow"><ArrowUpRight size={17} /></span>
      </button>
      <div className="product-body">
        <h3><button type="button" onClick={() => onView(laptop)}>{laptop.name}</button></h3>
        <p className="product-specs technical">{laptop.chip} <span>·</span> {laptop.ram} <span>·</span> {laptop.storage}</p>
        <div className="product-price-row">
          <p className="price">{pkr(laptop.price)}</p>
          <button className="text-link" type="button" aria-label={`Full specs for ${laptop.name}`} onClick={() => onView(laptop)}>Full specs <ArrowUpRight size={15} /></button>
        </div>
        <div className="product-actions">
          <button className="button button-outline" type="button" aria-label={`Add ${laptop.name} to cart`} onClick={() => onAdd(laptop)}><ShoppingBag size={16} /> Add to cart</button>
          <ChatLink className="button button-whatsapp-soft" href={productChat(laptop)} aria-label={`Order ${laptop.name} on WhatsApp`}><WhatsAppIcon size={17} /> Order on WhatsApp</ChatLink>
        </div>
      </div>
    </article>
  );
}

export default function Storefront() {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [condition, setCondition] = useState("All");
  const [range, setRange] = useState("all");
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState<Laptop | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const cartButton = useRef<HTMLButtonElement>(null);
  const cartFromProduct = useRef(false);

  const cartSnapshot = useSyncExternalStore(subscribeCart, readCart, readServerCart);
  const items = useMemo(() => cartItems(parseCart(cartSnapshot)), [cartSnapshot]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const priceRange = ranges.find(({ option }) => option === range) ?? ranges[0];
  const visible = laptops.filter((laptop) => {
    const searchable = [laptop.name, laptop.brand, laptop.processor, laptop.ram, laptop.storage, laptop.graphics, ...laptop.categories].join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term))
      && (brand === "All" || brand === laptop.brand)
      && (category === "All" || laptop.categories.some((value) => value === category))
      && (condition === "All" || condition === laptop.condition)
      && laptop.price >= priceRange.low && laptop.price < priceRange.high;
  });

  if (sort === "price-asc") visible.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") visible.sort((a, b) => b.price - a.price);

  const filtersActive = Boolean(query || brand !== "All" || category !== "All" || condition !== "All" || range !== "all" || sort !== "featured");

  function resetFilters() {
    setQuery("");
    setBrand("All");
    setCategory("All");
    setCondition("All");
    setRange("all");
    setSort("featured");
  }

  function addToCart(laptop: Laptop) {
    changeQuantity(laptop.id, 1);
    cartFromProduct.current = selected !== null;
    setSelected(null);
    setCartOpen(true);
  }

  function closeCart() {
    setCartOpen(false);
    if (cartFromProduct.current) {
      requestAnimationFrame(() => cartButton.current?.focus());
      cartFromProduct.current = false;
    }
  }

  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="service-bar">
        <div className="container service-inner">
          <a href="#why-laptopwave"><MapPin size={15} /> <span><span className="service-location">Backed by </span>Shan Electronics <span className="service-location">· Bhakkar, Pakistan</span></span></a>
          <a href="#how-it-works"><Truck size={16} /> <span><span className="service-location">Nationwide </span>Delivery in 2–3 days</span></a>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Wordmark />
          <nav className="header-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button className="icon-button search-trigger" type="button" aria-label="Search catalog" onClick={() => search.current?.focus()}><Search size={20} /></button>
            <button className="icon-button cart-trigger" ref={cartButton} type="button" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={() => setCartOpen(true)}>
              <ShoppingBag size={20} /><span className="cart-count">{count}</span>
            </button>
            <ChatLink className="button button-whatsapp-soft header-chat" aria-label={`WhatsApp ${phone}`}><WhatsAppIcon /><span>{phone}</span></ChatLink>
            <details className="mobile-menu" ref={mobileMenu} onKeyDown={(event) => {
              if (event.key === "Escape" && event.currentTarget.open) {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}>
              <summary className="icon-button" aria-label="Navigation menu"><Menu size={20} /></summary>
              <nav aria-label="Mobile navigation">
                {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => { if (mobileMenu.current) mobileMenu.current.open = false; }}>{label}</a>)}
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="container hero" aria-labelledby="hero-title">
          <div className="hero-main">
            <div className="hero-copy">
              <h1 id="hero-title">Serious laptops.<br /><span>Straight answers.</span></h1>
              <p>Shop imported and box-pack laptops across Pakistan. See the exact unit on WhatsApp before it leaves our Bhakkar shop.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#catalog">Browse laptops <ArrowDown size={18} /></a>
                <ChatLink className="button button-outline"><WhatsAppIcon /> Talk on WhatsApp</ChatLink>
              </div>
            </div>
            <figure className="hero-feature">
              <div className="hero-photo">
                <Image src="/images/hero-laptop.jpg" alt="Open space-grey laptop with a blue geometric screen, staged in a light studio" width={1280} height={720} preload />
                <span className="feature-label"><span /> Featured · Studio reference</span>
              </div>
              <figcaption>
                <div className="feature-model">
                  <strong>{featured.name}</strong>
                  <span className="technical">{featured.ram} · {featured.storage}</span>
                </div>
                <span className="price">{pkr(featured.price)}</span>
                <button type="button" className="icon-button feature-open" aria-label={`View specs for ${featured.name}`} onClick={() => setSelected(featured)}><ArrowUpRight size={21} /></button>
              </figcaption>
            </figure>
          </div>
          <ul className="trust-strip">
            {trust.map(({ icon: Icon, label, detail }) => (
              <li key={label}><Icon size={23} strokeWidth={1.65} /><div><strong>{label}</strong><span>{detail}</span></div></li>
            ))}
          </ul>
        </section>

        <section className="container catalog" id="catalog" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <div className="section-heading">
              <h2 id="catalog-title">Browse the catalog</h2>
              <p>Compare laptops by use, condition and budget.</p>
            </div>
            <p className="catalog-note">Studio photos · Exact-unit videos on request</p>
          </div>

          <div className="filter-panel" role="search" aria-label="Find a laptop">
            <div className="category-row" role="group" aria-label="Category">
              {["All", ...categories].map((item) => (
                <button className="filter-pill" key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item === "All" ? "All laptops" : item}</button>
              ))}
            </div>
            <div className="filter-fields">
              <div className="search-field">
                <Search size={18} aria-hidden="true" />
                <input ref={search} aria-label="Search laptops" type="search" placeholder="Search model, brand or specs" value={query} onChange={(event) => setQuery(event.target.value)} />
                {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); search.current?.focus(); }}><X size={17} /></button>}
              </div>
              <label className="select-field"><span>Brand</span><select value={brand} onChange={(event) => setBrand(event.target.value)}>
                <option value="All">All brands</option>
                {brands.map((item) => <option key={item}>{item}</option>)}
              </select><ChevronDown size={15} aria-hidden="true" /></label>
              <label className="select-field"><span>Price</span><select value={range} onChange={(event) => setRange(event.target.value)}>
                {ranges.map(({ label, option }) => <option value={option} key={option}>{label}</option>)}
              </select><ChevronDown size={15} aria-hidden="true" /></label>
              <label className="select-field sort-field"><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select><ChevronDown size={15} aria-hidden="true" /></label>
            </div>
            <div className="filter-bottom">
              <div className="condition-filter" role="group" aria-label="Condition">
                <span className="filter-label">Condition</span>
                {["All", ...conditions].map((item) => (
                  <button key={item} type="button" aria-pressed={item === condition} onClick={() => setCondition(item)}>{item}</button>
                ))}
              </div>
              <div className="result-summary">
                {filtersActive && <button className="text-link" type="button" onClick={resetFilters}>Clear filters</button>}
                <span className="technical" role="status">{visible.length} {visible.length === 1 ? "laptop" : "laptops"}</span>
              </div>
            </div>
          </div>

          {visible.length > 0 ? (
            <div className="product-grid">
              {visible.map((laptop) => <ProductCard laptop={laptop} onView={setSelected} onAdd={addToCart} key={laptop.id} />)}
            </div>
          ) : (
            <div className="empty-state catalog-empty">
              <SlidersHorizontal size={30} strokeWidth={1.6} />
              <h3>No laptops match these filters</h3>
              <p>Try a different model name or clear the filters to see the full catalog.</p>
              <button className="button button-primary" type="button" onClick={resetFilters}>Show all laptops <ArrowRight size={17} /></button>
            </div>
          )}
        </section>

        <BuyerGuide />
      </main>

      <Footer />
      {selected && <ProductDrawer key="product" laptop={selected} onClose={() => setSelected(null)} onAdd={addToCart} />}
      {cartOpen && <CartDrawer key="cart" items={items} onClose={closeCart} />}
    </div>
  );
}
