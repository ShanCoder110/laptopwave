"use client";

import Link from "next/link";
import { ArrowLeft, LayoutDashboard, LogOut, Package, Pencil, Plus, Search, ShoppingBag, Trash2, Upload } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { categories, conditions, type Laptop, type Order, type OrderStatus, orderStatuses, pkr, type ProductFields, studioImages } from "../lib/catalog";
import { Dialog } from "./dialog";
import { Wordmark } from "./identity";
import { ProductImage } from "./product-image";

class RequestError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch(path, {
    method, cache: "no-store",
    ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
  if (response.status === 204) return undefined as T;
  const result = await response.json();
  if (!response.ok) throw new RequestError(result.error ?? "The request failed. Please try again.", response.status);
  return result as T;
}

const message = (error: unknown) => error instanceof Error ? error.message : "Something went wrong. Please try again.";
const sections = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Products", icon: Package },
  { label: "Orders", icon: ShoppingBag },
] as const;
type Section = typeof sections[number]["label"];
type Editor = { kind: "edit"; product?: Laptop } | { kind: "delete"; product: Laptop };

export function Admin({ initiallyAuthenticated, cloudinary }: { initiallyAuthenticated: boolean; cloudinary: boolean }) {
  const [authenticated, setAuthenticated] = useState(initiallyAuthenticated);
  const [section, setSection] = useState<Section>("Overview");
  const [products, setProducts] = useState<Laptop[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(initiallyAuthenticated);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [reload, setReload] = useState(0);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [editor, setEditor] = useState<Editor | null>(null);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;
    Promise.all([api<Laptop[]>("/api/products"), api<Order[]>("/api/orders")]).then(([inventory, sales]) => {
      if (!cancelled) { setProducts(inventory); setOrders(sales); }
    }).catch((error: unknown) => {
      if (cancelled) return;
      if (error instanceof RequestError && error.status === 401) setAuthenticated(false);
      setError(message(error));
    }).finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [authenticated, reload]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    setBusy("auth");
    setError("");
    try {
      await api("/api/admin/auth", "POST", { password });
      setLoading(true);
      setAuthenticated(true);
    } catch (error) { setError(message(error)); }
    finally { setBusy(""); }
  }

  async function logout() {
    await mutate("auth", async () => {
      await api("/api/admin/auth", "DELETE");
      setAuthenticated(false);
      setProducts([]);
      setOrders([]);
      setEditor(null);
      setSection("Overview");
    });
  }

  async function mutate(key: string, action: () => Promise<void>) {
    setBusy(key);
    setError("");
    setNotice("");
    try { await action(); }
    catch (error) {
      if (error instanceof RequestError && error.status === 401) {
        setAuthenticated(false);
        setEditor(null);
      }
      setError(message(error));
    } finally { setBusy(""); }
  }

  const flags = [["in_stock", "In stock"], ["featured", "Featured"], ["is_deal", "Deal"]] as const;
  const matching = products.filter((product) => (!category || product.category === category) &&
    `${product.name} ${product.brand} ${product.short_specs}`.toLowerCase().includes(query.trim().toLowerCase()));
  const revenue = orders.filter(({ status }) => status === "Delivered").reduce((sum, order) => sum + order.total_pkr, 0);
  const kpis = [
    ["Total Laptops", products.length], ["In Stock", products.filter((p) => p.in_stock).length],
    ["Featured", products.filter((p) => p.featured).length], ["Active Deals", products.filter((p) => p.is_deal && p.in_stock).length],
    ["Total Orders", orders.length], ["Revenue (PKR)", pkr(revenue)],
  ];

  if (!authenticated) return <main className="admin-login">
    <div className="login-card">
      <Wordmark />
      <h1>Admin login</h1>
      <form className="stack-form" onSubmit={login}>
        <label>Admin Password<input name="password" type="password" autoComplete="current-password" required /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="button button-primary" disabled={busy === "auth"}>{busy === "auth" ? "Signing in…" : "Sign in"}</button>
      </form>
      <Link className="text-link" href="/"><ArrowLeft size={16} />Back to Storefront</Link>
    </div>
  </main>;

  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <Wordmark />
      <nav aria-label="Admin navigation">{sections.map(({ label, icon: Icon }) => (
        <button key={label} type="button" aria-current={section === label ? "page" : undefined} onClick={() => { setSection(label); setNotice(""); }}><Icon size={19} />{label}</button>
      ))}</nav>
      <div className="admin-sidebar-end">
        <Link href="/"><ArrowLeft size={18} />Back to Storefront</Link>
        <button type="button" disabled={Boolean(busy)} onClick={logout}><LogOut size={18} />Logout</button>
      </div>
    </aside>

    <main className="admin-main">
      <header className="admin-heading"><h1>{section}</h1>
        {section === "Products" && <button className="button button-primary" onClick={() => setEditor({ kind: "edit" })}><Plus size={20} />Add New Laptop</button>}
      </header>
      {error && <div className="admin-alert" role="alert"><p className="error">{error}</p><button className="text-link" onClick={() => { setError(""); setLoading(true); setReload((value) => value + 1); }}>Reload data</button></div>}
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      {loading ? <p className="muted" role="status">Loading shop data…</p> : <>
        {section === "Overview" && <div className="admin-kpis">
          {kpis.map(([label, value]) => <div className="admin-kpi" key={label}><span>{label}</span><strong>{value}</strong>{label === "Revenue (PKR)" && <small>Delivered orders</small>}</div>)}
        </div>}

        {section === "Products" && <>
          <div className="admin-filters">
            <label>Search<div className="admin-search"><Search size={17} /><input type="search" placeholder="Model, brand or specs" value={query} onChange={(event) => setQuery(event.target.value)} /></div></label>
            <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((value) => <option key={value}>{value}</option>)}</select></label>
            <p className="muted" role="status">{matching.length} laptops</p>
          </div>
          {matching.length > 0 ? <div className="table-scroll admin-table" role="region" aria-label="Product inventory" tabIndex={0}>
            <table>
              <thead><tr><th scope="col">Laptop</th><th scope="col">PKR Price</th><th scope="col">Condition</th>{flags.map(([field, label]) => <th scope="col" key={field}>{label}</th>)}<th scope="col">Actions</th></tr></thead>
              <tbody>{matching.map((product) => <tr key={product.id}>
                <th scope="row"><div className="admin-product"><div className="admin-photo"><ProductImage src={product.image_url} category={product.category} sizes="64px" /></div><div><strong>{product.name}</strong><small>{product.short_specs}</small></div></div></th>
                <td className="nowrap">{pkr(product.price_pkr)}</td><td>{product.condition}</td>
                {flags.map(([field, label]) => <td key={field}><button className="toggle" type="button" role="switch" aria-label={`${label} for ${product.name}`} aria-checked={product[field]} disabled={Boolean(busy)} onClick={() => mutate(product.id, async () => {
                  const updated = await api<Laptop>(`/api/products/${product.id}`, "PATCH", { [field]: !product[field] });
                  setProducts((items) => items.map((item) => item.id === updated.id ? updated : item));
                  setNotice(`${label} updated for ${product.name}.`);
                })}><span /></button></td>)}
                <td><div className="row-actions"><button className="icon-button" type="button" aria-label={`Edit ${product.name}`} onClick={() => setEditor({ kind: "edit", product })}><Pencil size={17} /></button><button className="icon-button" type="button" aria-label={`Delete ${product.name}`} onClick={() => setEditor({ kind: "delete", product })}><Trash2 size={17} /></button></div></td>
              </tr>)}</tbody>
            </table>
          </div> : <div className="empty-state"><p>No laptops match this search.</p><button className="button button-outline" onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</button></div>}
        </>}

        {section === "Orders" && (orders.length ? <div className="table-scroll admin-table order-table" role="region" aria-label="Customer orders" tabIndex={0}>
          <table>
            <thead><tr>{["Order #", "Customer Name", "Phone", "City", "Items", "PKR Total", "Channel", "Status"].map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
            <tbody>{orders.map((order) => <tr key={order.id}>
              <th scope="row">{order.order_number}</th><td>{order.customer_name}</td><td><a href={`tel:${order.customer_phone}`}>{order.customer_phone}</a></td>
              <td>{order.customer_city}{order.customer_address && <small>{order.customer_address}</small>}</td>
              <td><ul>{order.items.map((item) => <li key={item.product_id}>{item.quantity} × {item.name}</li>)}</ul></td>
              <td className="nowrap">{pkr(order.total_pkr)}</td><td>{order.channel}</td>
              <td><select aria-label={`Status for order ${order.order_number}`} value={order.status} disabled={Boolean(busy)} onChange={(event) => {
                const status = event.target.value as OrderStatus;
                void mutate(order.id, async () => {
                  const updated = await api<Order>(`/api/orders/${order.id}`, "PATCH", { status });
                  setOrders((items) => items.map((item) => item.id === updated.id ? updated : item));
                  setNotice(`Order ${order.order_number} updated to ${status}.`);
                });
              }}>{orderStatuses.map((value) => <option key={value}>{value}</option>)}</select></td>
            </tr>)}</tbody>
          </table>
        </div> : <div className="empty-state"><ShoppingBag size={27} /><h3>No orders yet</h3><p>Orders submitted through quick checkout appear here.</p></div>)}
      </>}
    </main>
    {editor?.kind === "edit" && <ProductEditor product={editor.product} cloudinary={cloudinary} onClose={() => setEditor(null)} onSave={(product) => {
      setProducts((current) => current.some(({ id }) => id === product.id) ? current.map((item) => item.id === product.id ? product : item) : [...current, product]);
      setNotice(`${product.name} saved.`);
      setEditor(null);
    }} />}
    {editor?.kind === "delete" && <Dialog title="Delete laptop" onClose={() => { if (!busy) setEditor(null); }} footer={<button className="button button-primary" disabled={Boolean(busy)} onClick={() => mutate(editor.product.id, async () => {
      await api(`/api/products/${editor.product.id}`, "DELETE");
      setProducts((current) => current.filter(({ id }) => id !== editor.product.id));
      setNotice(`${editor.product.name} deleted.`);
      setEditor(null);
    })}>{busy ? "Deleting…" : "Delete laptop"}</button>}>
      <p>Remove <strong>{editor.product.name}</strong> from the catalog?</p>
      {error && <p className="error" role="alert">{error}</p>}
    </Dialog>}
  </div>;
}

type Signature = { mode: "local" } | { mode: "cloudinary"; folder: string; timestamp: number; signature: string; apiKey: string; uploadUrl: string };

function ProductEditor({ product, cloudinary, onClose, onSave }: {
  product?: Laptop; cloudinary: boolean; onClose: () => void; onSave: (product: Laptop) => void;
}) {
  const [image, setImage] = useState(product?.image_url ?? studioImages[0]);
  const [busy, setBusy] = useState<"saving" | "uploading" | "">("");
  const [error, setError] = useState("");
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState<string | null>(product?.slug ?? null);
  const generatedSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  async function upload(file: File) {
    setBusy("uploading");
    setError("");
    try {
      const signed = await api<Signature>("/api/admin/cloudinary/sign", "POST");
      if (signed.mode === "local") throw new Error("Cloudinary is unavailable. Choose a studio image or enter an image URL.");
      const form = new FormData();
      form.set("file", file);
      form.set("api_key", signed.apiKey);
      form.set("timestamp", String(signed.timestamp));
      form.set("folder", signed.folder);
      form.set("signature", signed.signature);
      const response = await fetch(signed.uploadUrl, { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok || typeof result.secure_url !== "string") throw new Error(result.error?.message ?? "Image upload failed.");
      setImage(result.secure_url);
    } catch (error) { setError(message(error)); }
    finally { setBusy(""); }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const fields: ProductFields = {
      name, slug: slug ?? generatedSlug, brand: value("brand"), category: value("category") as ProductFields["category"],
      condition: value("condition") as ProductFields["condition"], price_pkr: Number(value("price_pkr")),
      original_price_pkr: value("original_price_pkr") ? Number(value("original_price_pkr")) : null,
      cpu: value("cpu"), ram: value("ram"), storage: value("storage"), display: value("display"), gpu: value("gpu"),
      battery_health: value("battery_health"), warranty: value("warranty"), image_url: image,
      short_specs: value("short_specs") || `${value("cpu")} · ${value("ram")} RAM · ${value("storage")}`,
      description: value("description") || null, charger_included: data.has("charger_included"),
      in_stock: data.has("in_stock"), featured: data.has("featured"), is_deal: data.has("is_deal"),
    };
    setBusy("saving");
    setError("");
    try {
      onSave(await api<Laptop>(product ? `/api/products/${product.id}` : "/api/products", product ? "PATCH" : "POST", fields));
    } catch (error) { setError(message(error)); }
    finally { setBusy(""); }
  }

  return <Dialog title={product ? "Edit Laptop" : "Add New Laptop"} onClose={() => { if (!busy) onClose(); }} wide footer={
    <button className="button button-primary" type="submit" form="product-editor" disabled={Boolean(busy)}>{busy === "saving" ? "Saving…" : busy === "uploading" ? "Uploading image…" : "Save laptop"}</button>
  }>
    <form id="product-editor" className="form-grid" onSubmit={save}>
      <label>Laptop name<input required maxLength={180} value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Slug<input required maxLength={180} value={slug ?? generatedSlug} onChange={(event) => setSlug(event.target.value)} /></label>
      <label>Brand<input name="brand" required defaultValue={product?.brand} maxLength={180} /></label>
      <label>Category<select name="category" defaultValue={product?.category ?? "Business"}>{categories.map((value) => <option key={value}>{value}</option>)}</select></label>
      <label>Condition<select name="condition" defaultValue={product?.condition}>{conditions.map((value) => <option key={value}>{value}</option>)}</select></label>
      <label>PKR price<input required name="price_pkr" type="number" min="0" max="20000000" step="1" defaultValue={product?.price_pkr} /></label>
      <label>Original PKR price<input name="original_price_pkr" type="number" min="0" max="20000000" step="1" defaultValue={product?.original_price_pkr ?? ""} /></label>
      {([
        ["cpu", "CPU", ""], ["ram", "RAM", ""], ["storage", "SSD", ""], ["gpu", "GPU", ""], ["display", "Display", ""],
        ["battery_health", "Battery health", "90%+ · confirm exact unit"], ["warranty", "Warranty", "15-Day Checking Warranty"],
      ] as const).map(([key, label, fallback]) => <label key={key}>{label}<input name={key} defaultValue={product?.[key] ?? fallback} required maxLength={180} /></label>)}
      <label className="form-wide">Short specs<input name="short_specs" placeholder="Generated from CPU, RAM and SSD when empty" defaultValue={product?.short_specs} maxLength={180} /></label>
      <label className="form-wide">Description<textarea name="description" defaultValue={product?.description ?? ""} rows={3} maxLength={2000} /></label>
      <div className="form-wide editor-checks">
        {([["in_stock", "In Stock", true], ["featured", "Featured", false], ["is_deal", "Deal", false], ["charger_included", "Original charger included", true]] as const).map(([key, label, fallback]) => <label className="check-label" key={key}><input type="checkbox" name={key} defaultChecked={product?.[key] ?? fallback} />{label}</label>)}
      </div>
      <fieldset className="form-wide image-picker">
        <legend>Studio image</legend>
        {studioImages.map((src) => <button type="button" className="admin-photo" aria-pressed={image === src} aria-label={src.split("/").pop()?.replace(/\.jpg$/, "")} key={src} onClick={() => setImage(src)}><ProductImage src={src} sizes="96px" /></button>)}
      </fieldset>
      <label className="form-wide">Image URL<input required value={image} maxLength={1500} onChange={(event) => setImage(event.target.value)} /></label>
      {cloudinary && <label className="form-wide upload-label"><span><Upload size={16} />Upload to Cloudinary</span><input type="file" accept="image/*" disabled={Boolean(busy)} onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file); }} /></label>}
      {error && <p className="error form-wide" role="alert">{error}</p>}
    </form>
  </Dialog>;
}
