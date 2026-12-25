import { bodyObject, productFields, respond, uuid } from "../../../../lib/api";
import { DataError, deleteProduct, saveProduct } from "../../../../lib/data";

async function productId(context: RouteContext<"/api/products/[id]">) {
  const { id } = await context.params;
  if (!uuid.test(id)) throw new DataError("Invalid product ID.", 400);
  return id;
}

export function PATCH(request: Request, context: RouteContext<"/api/products/[id]">) {
  return respond(async () => {
    const id = await productId(context);
    return Response.json(await saveProduct(productFields(await bodyObject(request), true), id));
  }, true);
}

export function DELETE(_request: Request, context: RouteContext<"/api/products/[id]">) {
  return respond(async () => {
    await deleteProduct(await productId(context));
    return new Response(null, { status: 204 });
  }, true);
}
