import { bodyObject, respond, uuid } from "../../../../lib/api";
import { DataError, updateOrder } from "../../../../lib/data";
import { orderStatuses } from "../../../../lib/catalog";

export function PATCH(request: Request, context: RouteContext<"/api/orders/[id]">) {
  return respond(async () => {
    const { id } = await context.params;
    const input = await bodyObject(request);
    const status = orderStatuses.find((value) => value === input.status);
    if (!uuid.test(id) || !status) throw new DataError("Provide a valid order and status.", 400);
    return Response.json(await updateOrder(id, status));
  }, true);
}
