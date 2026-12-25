import { randomUUID } from "node:crypto";
import { type Laptop, type Order, type OrderStatus, type ProductFields } from "./catalog";
import seedProducts from "./seed-products.json";
import { getPublicSupabase, getServerSupabase } from "./supabase";

const demo = globalThis as typeof globalThis & {
  laptopWaveDemo?: { products: Laptop[]; orders: Order[] };
};
const memory = demo.laptopWaveDemo ??= { products: seedProducts as Laptop[], orders: [] };

type DatabaseError = { code: string; message: string };
export class DataError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

function isMissingTable(error: DatabaseError | null) {
  if (!error) return false;
  if (["42P01", "PGRST205"].includes(error.code)) return true;
  if (error.code === "23505") throw new DataError("That product or order already exists.", 409);
  console.error("LaptopWave database request failed", error.code);
  throw new DataError("The shop database is temporarily unavailable.", 503);
}

function writer() {
  const db = getServerSupabase();
  if (!db && getPublicSupabase()) {
    throw new DataError("The service-role key is required to manage the configured database.", 503);
  }
  return db;
}

export async function getInventory(): Promise<{ laptops: Laptop[]; demo: boolean }> {
  const db = getPublicSupabase() ?? getServerSupabase();
  if (db) {
    const { data, error } = await db.from("lw_products").select("*").order("created_at").order("id");
    if (!isMissingTable(error)) return { laptops: data as Laptop[], demo: false };
  }
  return { laptops: [...memory.products], demo: true };
}

export async function listProducts() {
  return (await getInventory()).laptops;
}

export async function saveProduct(fields: Partial<ProductFields>, id?: string): Promise<Laptop> {
  const now = new Date().toISOString();
  const db = writer();
  if (db) {
    const table = db.from("lw_products");
    const query = id ? table.update({ ...fields, updated_at: now }).eq("id", id) : table.insert(fields);
    const { data, error } = await query.select().maybeSingle();
    if (!isMissingTable(error)) {
      if (!data) throw new DataError("Laptop not found.", 404);
      return data as Laptop;
    }
  }
  const previous = id ? memory.products.find((product) => product.id === id) : undefined;
  if (id && !previous) throw new DataError("Laptop not found.", 404);
  if (fields.slug && memory.products.some((product) => product.slug === fields.slug && product.id !== id)) {
    throw new DataError("That product slug already exists.", 409);
  }
  const product = { ...previous, ...fields, id: id ?? randomUUID(), created_at: previous?.created_at ?? now, updated_at: now } as Laptop;
  memory.products = previous
    ? memory.products.map((entry) => entry.id === product.id ? product : entry)
    : [...memory.products, product];
  return product;
}

export async function deleteProduct(id: string) {
  const db = writer();
  if (db) {
    const { data, error } = await db.from("lw_products").delete().eq("id", id).select("id").maybeSingle();
    if (!isMissingTable(error)) {
      if (!data) throw new DataError("Laptop not found.", 404);
      return;
    }
  }
  if (!memory.products.some((product) => product.id === id)) throw new DataError("Laptop not found.", 404);
  memory.products = memory.products.filter((product) => product.id !== id);
}

export async function listOrders(): Promise<Order[]> {
  const db = writer();
  if (db) {
    const { data, error } = await db.from("lw_orders").select("*").order("created_at", { ascending: false });
    if (!isMissingTable(error)) return data as Order[];
  }
  return [...memory.orders];
}

function matchOrder(existing: Order | null, order: Order) {
  if (!existing || existing.customer_phone !== order.customer_phone || existing.customer_name !== order.customer_name) {
    throw new DataError("This checkout reference is already in use.", 409);
  }
  return existing;
}

export async function createOrder(order: Order): Promise<Order> {
  const db = writer();
  if (db) {
    const table = db.from("lw_orders");
    const { data, error } = await table.insert(order).select().single();
    if (error?.code === "23505") {
      const duplicate = await table.select("*").eq("id", order.id).maybeSingle();
      isMissingTable(duplicate.error);
      return matchOrder(duplicate.data as Order | null, order);
    }
    if (!isMissingTable(error)) return data as Order;
  }
  const duplicate = memory.orders.find(({ id }) => id === order.id);
  if (duplicate) return matchOrder(duplicate, order);
  memory.orders.unshift(order);
  return order;
}

export async function updateOrder(id: string, status: OrderStatus): Promise<Order> {
  const db = writer();
  if (db) {
    const { data, error } = await db.from("lw_orders").update({ status, updated_at: new Date().toISOString() }).eq("id", id).select().maybeSingle();
    if (!isMissingTable(error)) {
      if (!data) throw new DataError("Order not found.", 404);
      return data as Order;
    }
  }
  const order = memory.orders.find((entry) => entry.id === id);
  if (!order) throw new DataError("Order not found.", 404);
  order.status = status;
  return order;
}
