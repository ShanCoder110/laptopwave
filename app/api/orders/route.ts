import { randomUUID } from "node:crypto";
import { bodyObject, requiredText, respond, uuid } from "../../../lib/api";
import { createOrder, DataError, listOrders, listProducts } from "../../../lib/data";
import { type Order, type OrderItem } from "../../../lib/catalog";

export function GET() {
  return respond(async () => Response.json(await listOrders(), { headers: { "Cache-Control": "no-store" } }), true);
}

export function POST(request: Request) {
  return respond(async () => {
    const input = await bodyObject(request);
    const name = requiredText(input.customer_name, "Name");
    const phone = requiredText(input.customer_phone, "Phone", 25);
    if (!/^\+?[\d() -]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
      throw new DataError("Enter a valid phone number.", 400);
    }
    const city = requiredText(input.customer_city, "City", 100);
    const address = requiredText(input.customer_address, "Address", 300);
    if (!Array.isArray(input.items) || !input.items.length || input.items.length > 50) {
      throw new DataError("Add between 1 and 50 laptop models to your order.", 400);
    }
    const products = new Map((await listProducts()).map((product) => [product.id, product]));
    const seen = new Set<string>();
    const items: OrderItem[] = input.items.map((entry: unknown) => {
      if (!entry || typeof entry !== "object") throw new DataError("Invalid order item.", 400);
      const { product_id, quantity } = entry as Partial<OrderItem>;
      if (typeof product_id !== "string" || seen.has(product_id) || typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        throw new DataError("Use one line per model, with a quantity from 1 to 99.", 400);
      }
      const product = products.get(product_id);
      if (!product?.in_stock) throw new DataError(`${product?.name ?? "A laptop in your cart"} is no longer available.`, 409);
      seen.add(product_id);
      return { product_id, quantity, name: product.name, unit_price_pkr: product.price_pkr };
    });
    const id = typeof input.checkout_id === "string" && uuid.test(input.checkout_id) ? input.checkout_id.toLowerCase() : randomUUID();
    const total = items.reduce((sum, item) => sum + item.quantity * item.unit_price_pkr, 0);
    if (total > 2_147_483_647) throw new DataError("Please split this order into smaller orders.", 400);
    const order: Order = {
      id, order_number: `LW-${id.replaceAll("-", "").slice(0, 16).toUpperCase()}`,
      customer_name: name, customer_phone: phone, customer_city: city, customer_address: address,
      status: "Pending", channel: "Website + WhatsApp", items, total_pkr: total, created_at: new Date().toISOString(),
    };
    const saved = await createOrder(order);
    return Response.json({ order_number: saved.order_number, items: saved.items, total_pkr: saved.total_pkr }, { status: 201 });
  });
}
