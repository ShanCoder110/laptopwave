"use client";

import Image from "next/image";
import { ArrowRight, Minus, PackageCheck, Plus, ShoppingBag, Video, X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { type Laptop, phone, pkr, productChat } from "../lib/catalog";
import { cartItems, changeQuantity, orderLink } from "../lib/cart";
import { ChatLink, WhatsAppIcon } from "./identity";

function Drawer({ title, onClose, children, footer }: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previousFocus = document.activeElement;
    dialog.showModal();
    document.documentElement.classList.add("drawer-open");
    return () => {
      dialog.close();
      document.documentElement.classList.remove("drawer-open");
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, []);

  return (
    <dialog
      className="drawer"
      ref={ref}
      aria-labelledby="drawer-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="drawer-inner">
        <div className="drawer-header">
          <h2 id="drawer-title">{title}</h2>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close drawer"><X size={21} /></button>
        </div>
        <div className="drawer-content">{children}</div>
        {footer && <div className="drawer-footer">{footer}</div>}
      </div>
    </dialog>
  );
}

export function ProductDrawer({ laptop, onClose, onAdd }: {
  laptop: Laptop;
  onClose: () => void;
  onAdd: (laptop: Laptop) => void;
}) {
  const specs = [
    ["Processor", laptop.processor],
    ["RAM", laptop.ram],
    ["Storage", laptop.storage],
    ["Display", laptop.display],
    ["Graphics", laptop.graphics],
    ["Battery health (%)", laptop.condition === "Box-Pack New" ? "Check after unboxing" : "Request exact-unit reading"],
    ["Condition grade", laptop.condition],
    ["Original charger", "Included"],
    ["Checking warranty", "15 days"],
    ["Stock status", "Confirm availability"],
  ];

  return (
    <Drawer
      title="Laptop specifications"
      onClose={onClose}
      footer={
        <div className="detail-actions">
          <ChatLink href={productChat(laptop, true)} className="button button-outline video-action"><Video size={18} /> Request Exact-Unit Video on WhatsApp</ChatLink>
          <ChatLink href={productChat(laptop)} className="button button-green"><WhatsAppIcon /> Order on WhatsApp</ChatLink>
          <button type="button" className="button button-primary" onClick={() => onAdd(laptop)}><ShoppingBag size={17} /> Add to Cart</button>
        </div>
      }
    >
      <figure className="detail-photo">
        <Image src={laptop.image} alt={`${laptop.brand} laptop studio reference`} width={1152} height={864} />
        <figcaption>Studio reference</figcaption>
      </figure>
      <div className="detail-heading">
        <span className={`condition ${laptop.condition === "Box-Pack New" ? "condition-new" : ""}`}>{laptop.condition}</span>
        <h3>{laptop.name}</h3>
        <p className="price">{pkr(laptop.price)}</p>
      </div>
      <dl className="telemetry">
        {specs.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </Drawer>
  );
}

export function CartDrawer({ items, onClose }: {
  items: ReturnType<typeof cartItems>;
  onClose: () => void;
}) {
  const subtotal = items.reduce((total, { laptop, quantity }) => total + laptop.price * quantity, 0);

  return (
    <Drawer
      title="Your cart"
      onClose={onClose}
      footer={items.length > 0 && (
        <>
          <div className="cart-subtotal"><span>Subtotal</span><strong className="price">{pkr(subtotal)}</strong></div>
          <p className="courier-note"><PackageCheck size={19} /> Nationwide courier in 2–3 days after dispatch. Charges confirmed on WhatsApp.</p>
          <ChatLink className="button button-green full-order" href={orderLink(items, subtotal)}>
            <WhatsAppIcon /><span>Send Full Order on WhatsApp <span className="whitespace-nowrap">({phone})</span></span>
          </ChatLink>
        </>
      )}
    >
      {items.length > 0 ? (
        <ul className="cart-list">
          {items.map(({ laptop, quantity }) => (
            <li className="cart-row" key={laptop.id}>
              <Image src={laptop.image} alt="" width={96} height={72} />
              <div className="cart-row-info">
                <h3>{laptop.name}</h3>
                <p className="technical">{laptop.ram} · {laptop.storage}</p>
                <p className="price">{pkr(laptop.price * quantity)}</p>
                <div className="cart-row-controls">
                  <div className="quantity" role="group" aria-label={`Quantity for ${laptop.name}`}>
                    <button type="button" aria-label={`Decrease quantity of ${laptop.name}`} disabled={quantity === 1} onClick={() => changeQuantity(laptop.id, -1)}><Minus size={15} /></button>
                    <output aria-label="Quantity">{quantity}</output>
                    <button type="button" aria-label={`Increase quantity of ${laptop.name}`} disabled={quantity === 99} onClick={() => changeQuantity(laptop.id, 1)}><Plus size={15} /></button>
                  </div>
                  <button className="remove-button" type="button" aria-label={`Remove ${laptop.name}`} onClick={() => changeQuantity(laptop.id, "remove")}>Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <ShoppingBag size={35} strokeWidth={1.5} />
          <h3>Your cart is empty</h3>
          <p>Add a laptop to send your order to the shop.</p>
          <a href="#catalog" className="button button-primary" onClick={onClose}>Browse laptops <ArrowRight size={17} /></a>
        </div>
      )}
    </Drawer>
  );
}
