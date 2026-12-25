import { bodyObject, productFields, respond } from "../../../lib/api";
import { listProducts, saveProduct } from "../../../lib/data";

export const dynamic = "force-dynamic";

export function GET() {
  return respond(async () => Response.json(await listProducts()));
}

export function POST(request: Request) {
  return respond(async () => {
    const product = await saveProduct(productFields(await bodyObject(request), false));
    return Response.json(product, { status: 201 });
  }, true);
}
