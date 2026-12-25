"use client";

import { ArrowLeft, ArrowRight, GitCompareArrows, Minus, Plus, ShoppingBag, Trash2, Video } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { type Laptop, type OrderItem, phone, pkr, productChat } from "../lib/catalog";
import { type CartItem, changeQuantity, clearPurchased, orderLink } from "../lib/cart";
import { ChatLink, WhatsAppIcon } from "./identity";
import { Dialog } from "./dialog";
import { ProductImage } from "./product-image";

const comparison: [string, (product: Laptop) => string][] = [
  ["CPU", (p) => p.cpu], ["RAM", (p) => p.ram], ["SSD", (p) => p.storage],
  ["GPU", (p) => p.gpu], ["Display", (p) => p.display], ["Battery health", (p) => p.battery_health],
  ["Condition", (p) => p.condition], ["Warranty", (p) => p.warranty], ["PKR Price", (p) => pkr(p.price_pkr)],
];

export function ProductDrawer({ laptop, onClose, onAdd, onCompare, comparing }: {
  laptop: Laptop; onClose: () => void; onAdd: (laptop: Laptop) => void; onCompare: () => void; comparing: boolean;
}) {
  return (
    <Dialog title={laptop.name} onClose={onClose} footer={
      <>
        <button className="button button-primary" disabled={!laptop.in_stock} onClick={() => onAdd(laptop)}><ShoppingBag size={18} />{laptop.in_stock ? "Add to Cart" : "Out of stock"}</button>
        <ChatLink className="button button-outline" href={productChat(laptop)}><WhatsAppIcon />Order on WhatsApp ({phone})</ChatLink>
      </>
    }>
      <div className="detail-photo"><ProductImage src={laptop.image_url} category={laptop.category} alt={`${laptop.name} studio reference`} sizes="520px" /></div>
      <p className="detail-price">{pkr(laptop.price_pkr)}</p>
      {laptop.description && <p className="muted">{laptop.description}</p>}
      <dl className="detail-specs">
        {comparison.slice(0, -1).map(([label, get]) => <div key={label}><dt>{label}</dt><dd>{get(laptop)}</dd></div>)}
        <div><dt>Original charger</dt><dd>{laptop.charger_included ? "Included" : "Ask the shop"}</dd></div>
      </dl>
      <div className="detail-actions">
        <button className="button button-outline" onClick={onCompare}><GitCompareArrows size={17} />{comparing ? "View comparison" : "Add to Compare"}</button>
        <ChatLink className="button button-outline" href={productChat(laptop, true)}><Video size={17} />Request Exact-Unit Video on WhatsApp</ChatLink>
      </div>
    </Dialog>
  );
}

export function CompareDrawer({ laptops, ids, onChange, onClose }: {
  laptops: Laptop[]; ids: string[]; onChange: (ids: string[]) => void; onClose: () => void;
}) {
  const slots = Math.min(3, Math.max(2, ids.length + (ids.length === 2 ? 1 : 0)));
  const picked = Array.from({ length: slots }, (_, index) => laptops.find(({ id }) => id === ids[index]));
  function select(index: number, id: string) {
    const next = [...ids];
    next[index] = id;
    onChange(next);
  }
  return (
    <Dialog title="Compare laptops" onClose={onClose} wide>
      <p className="muted compare-intro">Choose two or three laptops to compare their specs and prices.</p>
      <div className="table-scroll compare-table" role="region" aria-label="Laptop comparison" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Specification</th>{picked.map((product, index) => (
            <th scope="col" key={index}>
              <select aria-label={`Laptop ${index + 1}`} value={product?.id ?? ""} onChange={(event) => select(index, event.target.value)}>
                <option value="">{index === 2 ? "Add a third laptop" : "Select a laptop"}</option>
                {laptops.map((laptop) => <option key={laptop.id} value={laptop.id} disabled={ids.includes(laptop.id) && laptop.id !== product?.id}>{laptop.name}</option>)}
              </select>
              {product && <div className="compare-photo"><ProductImage src={product.image_url} category={product.category} sizes="240px" /></div>}
            </th>
          ))}</tr></thead>
          <tbody>{comparison.map(([label, get]) => (
            <tr key={label}><th scope="row">{label}</th>{picked.map((product, index) => <td key={index}>{product ? get(product) : "—"}</td>)}</tr>
          ))}</tbody>
        </table>
      </div>
    </Dialog>
  );
}

export function CartDrawer({ items, onClose }: { items: CartItem[]; onClose: () => void }) {
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<{ number: string; link: string }>();
  const checkoutId = useRef("");
  const total = items.reduce((sum, { laptop, quantity }) => sum + laptop.price_pkr * quantity, 0);
  const lines = items.map(({ laptop, quantity }) => ({ product_id: laptop.id, name: laptop.name, quantity, unit_price_pkr: laptop.price_pkr }));
  const available = items.length > 0 && items.every(({ laptop }) => laptop.in_stock);

  async function checkout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !available) return;
    const customer = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const chat = window.open("about:blank", "_blank");
    if (chat) chat.opener = null;
    setBusy(true);
    setError("");
    try {
      checkoutId.current ||= globalThis.crypto.randomUUID();
      const response = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...customer, checkout_id: checkoutId.current, items: lines }),
      });
      const result = await response.json() as { error?: string; order_number: string; items: OrderItem[]; total_pkr: number };
      if (!response.ok) throw new Error(result.error ?? "Could not save the order. Please try again.");
      const link = orderLink(result.items, result.total_pkr, [
        `Order ${result.order_number}`, `Name: ${customer.customer_name}`, `Phone: ${customer.customer_phone}`,
        `City: ${customer.customer_city}`, `Address: ${customer.customer_address}`,
      ]);
      clearPurchased(items);
      setSaved({ number: result.order_number, link });
      setStep("done");
      if (chat) chat.location.replace(link);
    } catch (error) {
      chat?.close();
      setError(error instanceof Error ? error.message : "Could not save the order. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog title={step === "cart" ? "Your cart" : step === "checkout" ? "Quick checkout" : "Order saved"} onClose={() => { if (!busy) onClose(); }}
      footer={step === "cart" && items.length > 0 ? <>
        <div className="subtotal"><span>Subtotal</span><strong>{pkr(total)}</strong></div>
        <button className="button button-primary" disabled={!available} onClick={() => setStep("checkout")}>Quick checkout <ArrowRight size={18} /></button>
        {available && <ChatLink className="button button-outline" href={orderLink(lines, total)}><WhatsAppIcon />Message cart on WhatsApp</ChatLink>}
      </> : undefined}>
      {step === "cart" && (items.length ? <ul className="cart-items">{items.map(({ laptop, quantity }) => (
        <li key={laptop.id}>
          <div className="cart-photo"><ProductImage src={laptop.image_url} category={laptop.category} sizes="90px" /></div>
          <div><strong>{laptop.name}</strong><p>{laptop.in_stock ? pkr(laptop.price_pkr * quantity) : "Out of stock"}</p>
            <div className="quantity">
              <button type="button" aria-label={`Decrease quantity for ${laptop.name}`} onClick={() => changeQuantity(laptop, -1)}><Minus size={15} /></button>
              <output aria-label="Quantity">{quantity}</output>
              <button type="button" disabled={quantity >= 99 || !laptop.in_stock} aria-label={`Increase quantity for ${laptop.name}`} onClick={() => changeQuantity(laptop, 1)}><Plus size={15} /></button>
            </div>
          </div>
          <button className="icon-button" aria-label={`Remove ${laptop.name}`} onClick={() => changeQuantity(laptop, "remove")}><Trash2 size={17} /></button>
        </li>
      ))}</ul> : <div className="empty-state"><ShoppingBag size={30} /><h3>Your cart is empty</h3><button className="button button-primary" onClick={onClose}>Keep shopping</button></div>)}
      {step === "checkout" && <form className="stack-form" onSubmit={checkout}>
        <button className="text-link" type="button" disabled={busy} onClick={() => setStep("cart")}><ArrowLeft size={16} />Back to cart</button>
        <label>Name<input name="customer_name" autoComplete="name" maxLength={120} required /></label>
        <label>Phone<input name="customer_phone" type="tel" autoComplete="tel" maxLength={25} required /></label>
        <label>City<input name="customer_city" autoComplete="address-level2" maxLength={100} required /></label>
        <label>Address<textarea name="customer_address" autoComplete="street-address" maxLength={300} rows={3} required /></label>
        <div className="subtotal"><span>Subtotal</span><strong>{pkr(total)}</strong></div>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="button button-primary" disabled={busy || !available}><WhatsAppIcon />{busy ? "Saving order…" : "Save order & open WhatsApp"}</button>
      </form>}
      {step === "done" && saved && <div className="stack-form"><p>Order <strong>{saved.number}</strong> has been saved. Send your WhatsApp message to confirm delivery with Shan Electronics.</p><ChatLink className="button button-primary" href={saved.link}><WhatsAppIcon />Continue on WhatsApp</ChatLink></div>}
    </Dialog>
  );
}

export function WishlistDrawer({ laptops, onClose, onView, onRemove }: {
  laptops: Laptop[]; onClose: () => void; onView: (laptop: Laptop) => void; onRemove: (id: string) => void;
}) {
  return <Dialog title="Saved laptops" onClose={onClose}>
    {laptops.length ? <ul className="cart-items">{laptops.map((laptop) => (
      <li key={laptop.id}>
        <button className="cart-photo" onClick={() => onView(laptop)} aria-label={`View ${laptop.name}`}><ProductImage src={laptop.image_url} category={laptop.category} sizes="90px" /></button>
        <div><button className="text-link" onClick={() => onView(laptop)}>{laptop.name}</button><p>{pkr(laptop.price_pkr)}</p></div>
        <button className="icon-button" aria-label={`Remove ${laptop.name} from wishlist`} onClick={() => onRemove(laptop.id)}><Trash2 size={17} /></button>
      </li>
    ))}</ul> : <p>Tap the heart on a laptop to save it here.</p>}
  </Dialog>;
}
