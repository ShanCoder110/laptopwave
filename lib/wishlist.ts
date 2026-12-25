const wishlistKey = "laptopwave-wishlist";
const wishlistEvent = "laptopwave:wishlist";
let wishlistMemory: string | undefined;
export function readWishlist() {
  if (wishlistMemory !== undefined) return wishlistMemory;
  try { return localStorage.getItem(wishlistKey) ?? "[]"; } catch { return "[]"; }
}
export function subscribeWishlist(callback: () => void) {
  window.addEventListener(wishlistEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
  window.removeEventListener(wishlistEvent, callback);
  window.removeEventListener("storage", callback);
  };
}
export function wishlistIds(snapshot: string): string[] {
  try {
  const list: unknown = JSON.parse(snapshot);
  return Array.isArray(list) ? list.filter((id): id is string => typeof id === "string") : [];
  } catch { return []; }
}

export function toggleSaved(id: string) {
  const current = wishlistIds(readWishlist());
  const next = JSON.stringify(current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  try { localStorage.setItem(wishlistKey, next); wishlistMemory = undefined; } catch { wishlistMemory = next; }
  window.dispatchEvent(new Event(wishlistEvent));
}

