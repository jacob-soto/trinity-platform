/**
 * Order Desk API client — multi-vendor order routing.
 *
 * Docs: https://apidoc.orderdesk.me/
 */

import type { ShippingAddress } from "./printful";

export interface OrderDeskOrderInput {
  source_id: string;
  email?: string;
  shipping: ShippingAddress;
  items: Array<{
    name: string;
    price: number;
    quantity: number;
    code: string;
    metadata?: Record<string, unknown>;
  }>;
}

const ORDER_DESK_BASE = "https://app.orderdesk.me/api/v2";

export async function routeToOrderDesk(input: OrderDeskOrderInput) {
  const storeId = process.env.ORDER_DESK_STORE_ID;
  const apiKey = process.env.ORDER_DESK_API_KEY;
  if (!storeId || !apiKey) {
    throw new Error(
      "ORDER_DESK_STORE_ID and ORDER_DESK_API_KEY must be set; cannot route order.",
    );
  }

  const res = await fetch(`${ORDER_DESK_BASE}/orders`, {
    method: "POST",
    headers: {
      "ORDERDESK-STORE-ID": storeId,
      "ORDERDESK-API-KEY": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Order Desk API error ${res.status}: ${detail}`);
  }

  return (await res.json()) as { status: string; order: { id: string } };
}
