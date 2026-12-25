import { isAdmin } from "./admin-auth";
import { categories, conditions, studioImages, type ProductFields } from "./catalog";
import { DataError } from "./data";

export const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function respond(action: () => Promise<Response>, admin = false) {
  try {
    if (admin && !await isAdmin()) throw new DataError("Please sign in to continue.", 401);
    return await action();
  } catch (error) {
    if (error instanceof DataError) return Response.json({ error: error.message }, { status: error.status });
    console.error("LaptopWave API error", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: "The request could not be completed. Please try again." }, { status: 500 });
  }
}

export async function bodyObject(request: Request): Promise<Record<string, unknown>> {
  const value: unknown = await request.json().catch(() => null);
  if (value === null || Array.isArray(value) || typeof value !== "object") {
    throw new DataError("Send a valid JSON object.", 400);
  }
  return value as Record<string, unknown>;
}

export function requiredText(value: unknown, label: string, max = 120) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > max) {
    throw new DataError(`${label} is required and must be ${max} characters or fewer.`, 400);
  }
  return value.trim();
}

const textFields = {
  slug: "Slug", name: "Laptop name", brand: "Brand", category: "Category", condition: "Condition",
  cpu: "CPU", ram: "RAM", storage: "SSD", display: "Display", gpu: "GPU",
  battery_health: "Battery health", warranty: "Warranty", image_url: "Image URL", short_specs: "Short specs",
} as const;
const flags = ["charger_included", "in_stock", "featured", "is_deal"] as const;

export function productFields(input: Record<string, unknown>, partial: boolean): Partial<ProductFields> {
  const result: Record<string, unknown> = {};
  for (const [field, label] of Object.entries(textFields)) {
    if (!partial || field in input) result[field] = requiredText(input[field], label, field === "image_url" ? 1500 : 180);
  }
  if (result.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(result.slug))) throw new DataError("Use lowercase letters, numbers and hyphens in the slug.", 400);
  if (result.category && !categories.some((option) => option === result.category)) throw new DataError("Choose a valid category.", 400);
  if (result.condition && !conditions.some((option) => option === result.condition)) throw new DataError("Choose a valid condition.", 400);
  const image = result.image_url as string | undefined;
  if (image && !studioImages.includes(image)) {
    const url = URL.canParse(image) ? new URL(image) : null;
    if (url?.protocol !== "https:" || url.username || url.password) throw new DataError("Select a studio image or enter a secure HTTPS image URL.", 400);
  }
  for (const field of ["price_pkr", "original_price_pkr"] as const) {
    if (partial && !(field in input)) continue;
    const amount = input[field];
    if (field === "original_price_pkr" && amount == null) { result[field] = null; continue; }
    if (typeof amount !== "number" || !Number.isInteger(amount) || amount < 0 || amount > 20_000_000) {
      throw new DataError("Prices must be whole PKR amounts from 0 to 20,000,000.", 400);
    }
    result[field] = amount;
  }
  for (const field of flags) {
    if (partial && !(field in input)) continue;
    const value = input[field] ?? (field === "charger_included" || field === "in_stock");
    if (typeof value !== "boolean") throw new DataError(`Invalid setting for ${field}.`, 400);
    result[field] = value;
  }
  if (!partial || "description" in input) {
    result.description = input.description ? requiredText(input.description, "Description", 2000) : null;
  }
  if (!Object.keys(result).length) throw new DataError("Provide at least one product field.", 400);
  return result as Partial<ProductFields>;
}
