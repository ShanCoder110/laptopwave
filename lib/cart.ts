import { laptops, pkr, whatsapp } from "./catalog";

const laptopsById = new Map(laptops.map((laptop) => [laptop.id, laptop]));
type Cart = Record<string, number>;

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

export function parseCart(snapshot: string): Cart {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value).filter(([id, quantity]) =>
        laptopsById.has(id) && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 99,
      ),
    );
  } catch {
    return {};
  }
}

export function changeQuantity(id: string, change: number | "remove") {
  const cart = parseCart(readCart());
  const quantity = change === "remove" ? 0 : Math.min(99, (cart[id] ?? 0) + change);
  if (quantity > 0) cart[id] = quantity;
  else delete cart[id];

  const snapshot = JSON.stringify(cart);
  try {
    window.localStorage.setItem(storageKey, snapshot);
    memorySnapshot = undefined;
  } catch {
    memorySnapshot = snapshot;
  }
  window.dispatchEvent(new Event(cartEvent));
}

export function cartItems(cart: Cart) {
  return Array.from(laptopsById.values()).flatMap((laptop) => {
    const quantity = cart[laptop.id];
    return quantity ? [{ laptop, quantity }] : [];
  });
}

export function orderLink(items: ReturnType<typeof cartItems>, total: number) {
  const lines = items.map(({ laptop, quantity }) =>
    `• ${laptop.name} (${laptop.ram} / ${laptop.storage}) × ${quantity} — ${pkr(laptop.price)} PKR each, ${pkr(laptop.price * quantity)} PKR line total`,
  );
  return whatsapp([
    "Hi LaptopWave, I'd like to place an order:",
    "",
    ...lines,
    "",
    `Items subtotal: ${pkr(total)} PKR`,
    "Please confirm availability, exact-unit video, delivery charges and payment options.",
  ].join("\n"));
}
