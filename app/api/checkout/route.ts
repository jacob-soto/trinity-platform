/**
 * POST /api/checkout
 *
 * 1. Completes the Medusa cart -> order.
 * 2. Routes each order line item to the correct manufacturing API
 *    based on its category.
 *
 * Request body:
 *   {
 *     "cartId": "cart_01...",
 *     "shippingAddress": ShippingAddress
 *   }
 */

import { NextResponse } from "next/server";
import { requireMedusa } from "@/lib/medusa";
import { routeLineItem, type LineItem } from "@/lib/logistics";
import type { ShippingAddress } from "@/lib/logistics/printful";

interface CheckoutBody {
  cartId: string;
  shippingAddress: ShippingAddress;
}

export async function POST(req: Request) {
  let body: CheckoutBody;
  try {
    body = (await req.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { cartId, shippingAddress } = body;
  if (!cartId || !shippingAddress) {
    return NextResponse.json(
      { error: "cartId and shippingAddress are required" },
      { status: 400 },
    );
  }

  try {
    const medusa = requireMedusa();

    // 1. Complete the cart -> order.
    const { type, data } = await medusa.carts.complete(cartId);
    if (type !== "order") {
      return NextResponse.json(
        { error: "Cart completion did not return an order", details: data },
        { status: 502 },
      );
    }
    const order = data;

    // 2. Route each line item to the correct fulfillment API.
    const items = (order.items ?? []) as unknown as LineItem[];
    const routingResults = await Promise.all(
      items.map((item) => routeLineItem(item, shippingAddress)),
    );

    const failures = routingResults.filter((r) => r.provider === "unrouted");
    return NextResponse.json(
      {
        success: failures.length === 0,
        orderId: order.id,
        routing: routingResults,
      },
      { status: failures.length === 0 ? 200 : 207 },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
