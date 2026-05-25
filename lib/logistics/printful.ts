/**
 * Printful API client — custom apparel print-on-demand.
 *
 * Docs: https://developers.printful.com/docs/
 */

export interface PrintfulOrderInput {
  sku: string;
  quantity: number;
  recipient: ShippingAddress;
}

export interface ShippingAddress {
  name: string;
  address1: string;
  address2?: string;
  city: string;
  state_code: string;
  country_code: string;
  zip: string;
  email?: string;
  phone?: string;
}

const PRINTFUL_BASE = "https://api.printful.com";

export async function routeToPrintful(input: PrintfulOrderInput) {
  const key = process.env.PRINTFUL_API_KEY;
  if (!key) {
    throw new Error("PRINTFUL_API_KEY is not set; cannot route order to Printful.");
  }

  const body = {
    recipient: input.recipient,
    items: [
      {
        sync_variant_id: input.sku,
        quantity: input.quantity,
      },
    ],
  };

  const res = await fetch(`${PRINTFUL_BASE}/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Printful API error ${res.status}: ${detail}`);
  }

  return (await res.json()) as { result: { id: number; external_id: string } };
}
