import { type Laptop, type OrderItem, pkr, whatsapp } from "./catalog";

const storageKey = "laptopwave-cart-v1";
const cartEvent = "laptopwave:cart";
const emptySnapshot = "{}";
let memorySnapshot: string | undefined;

export function subscribeCart(callback: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) callback();
  }
  window.addEventListener(cartEvent, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(cartEvent, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function readCart() {
  if (memorySnapshot !== undefined) return memorySnapshot;
  try {
    return window.localStorage.getItem(storageKey) ?? emptySnapshot;
  } catch {
    return emptySnapshot;
  }
}

export const readServerCart = () => emptySnapshot;

function parseCart(snapshot: string): Record<string, number> {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([, quantity]) =>
      Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 99,
    ));
  } catch {
    return {};
  }
}

function writeCart(cart: Record<string, number>) {
  const snapshot = JSON.stringify(cart);
  try {
    window.localStorage.setItem(storageKey, snapshot);
    memorySnapshot = undefined;
  } catch {
    memorySnapshot = snapshot;
  }
  window.dispatchEvent(new Event(cartEvent));
}

export function changeQuantity(laptop: Laptop, change: number | "remove") {
  const cart = parseCart(readCart());
  const quantity = change === "remove" ? 0 : Math.min(99, (cart[laptop.id] ?? cart[laptop.slug] ?? 0) + change);
  delete cart[laptop.slug];
  if (quantity > 0) cart[laptop.id] = quantity;
  else delete cart[laptop.id];
  writeCart(cart);
}

export function clearPurchased(items: CartItem[]) {
  const cart = parseCart(readCart());
  for (const { laptop, quantity } of items) {
    const remaining = (cart[laptop.id] ?? cart[laptop.slug] ?? 0) - quantity;
    delete cart[laptop.id];
    delete cart[laptop.slug];
    if (remaining > 0) cart[laptop.id] = remaining;
  }
  writeCart(cart);
}

export type CartItem = { laptop: Laptop; quantity: number };

export function cartItems(snapshot: string, laptops: Laptop[]): CartItem[] {
  const cart = parseCart(snapshot);
  return laptops.flatMap((laptop) => {
    const quantity = cart[laptop.id] ?? cart[laptop.slug];
    return quantity ? [{ laptop, quantity }] : [];
  });
}

export function orderLink(items: OrderItem[], total: number, details: string[] = []) {
  return whatsapp([
    "Hi LaptopWave, I'd like to place an order.",
    ...details,
    "",
    ...items.map(({ name, quantity, unit_price_pkr }) => `• ${name} × ${quantity} — ${pkr(unit_price_pkr * quantity)}`),
    "",
    `Items subtotal: ${pkr(total)}`,
    "Please confirm availability, exact-unit video, delivery charges and payment options.",
  ].join("\n"));
}
