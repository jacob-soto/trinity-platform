/**
 * Logistics router — splits a Medusa order's line items across
 * specialized manufacturing APIs based on item category.
 *
 * Extend by adding a new provider client under ./<name>.ts and
 * registering its category in `routeLineItem` below.
 */

import { routeToPrintful, type ShippingAddress } from "./printful";
import { routeToOrderDesk } from "./order-desk";
import { routeToShapeways } from "./shapeways";

export interface LineItem {
  id: string;
  sku: string;
  title: string;
  unit_price: number;
  quantity: number;
  /** Used by the router to pick a manufacturing API. */
  category?:
    | "workout_gear"
    | "custom_apparel"
    | "custom_hard_goods"
    | "supplements"
    | "media"
    | string;
  metadata?: Record<string, unknown>;
}

export interface RoutingResult {
  itemId: string;
  provider: "printful" | "order_desk" | "shapeways" | "unrouted";
  reference?: string;
  error?: string;
}

export const orderDeskRouter = {
  routeToPrintful,
  routeToOrderDesk,
  routeToShapeways,
};

export async function routeLineItem(
  item: LineItem,
  recipient: ShippingAddress,
): Promise<RoutingResult> {
  try {
    switch (item.category) {
      case "workout_gear":
      case "custom_apparel": {
        const res = await routeToPrintful({
          sku: item.sku,
          quantity: item.quantity,
          recipient,
        });
        return {
          itemId: item.id,
          provider: "printful",
          reference: res.result.external_id ?? String(res.result.id),
        };
      }

      case "custom_hard_goods": {
        const modelId = (item.metadata?.modelId as string) ?? item.sku;
        const res = await routeToShapeways({
          modelId,
          quantity: item.quantity,
          recipient,
        });
        return {
          itemId: item.id,
          provider: "shapeways",
          reference: JSON.stringify(res),
        };
      }

      case "supplements":
      case "media":
      default: {
        const res = await routeToOrderDesk({
          source_id: item.id,
          shipping: recipient,
          items: [
            {
              name: item.title,
              price: item.unit_price,
              quantity: item.quantity,
              code: item.sku,
              metadata: item.metadata,
            },
          ],
        });
        return {
          itemId: item.id,
          provider: "order_desk",
          reference: res.order.id,
        };
      }
    }
  } catch (err) {
    return {
      itemId: item.id,
      provider: "unrouted",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
