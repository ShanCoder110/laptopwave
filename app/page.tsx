import Storefront from "../components/storefront";
import { type Laptop } from "../lib/catalog";
import { getInventory } from "../lib/data";
import seed from "../lib/seed-products.json";

export const dynamic = "force-dynamic";

export default async function Home() {
  const inventory = await getInventory().catch(() => null);
  return <Storefront laptops={inventory?.laptops ?? seed as Laptop[]} demoCatalog={inventory?.demo ?? true} catalogUnavailable={inventory === null} />;
}
