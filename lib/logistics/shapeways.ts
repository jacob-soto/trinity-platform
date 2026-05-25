/**
 * Shapeways API client — on-demand 3D printing, CNC, injection
 * molding for hard goods.
 *
 * Docs: https://developers.shapeways.com/
 *
 * NOTE: Shapeways uses OAuth 1.0 client credentials. The skeleton
 * below exists so the route compiles; replace with a real OAuth flow
 * (or swap for Hubs / Protolabs equivalents) before going live.
 */

import type { ShippingAddress } from "./printful";

export interface ShapewaysOrderInput {
  modelId: string;
  quantity: number;
  material?: string;
  recipient: ShippingAddress;
}

export async function routeToShapeways(input: ShapewaysOrderInput) {
  const clientId = process.env.SHAPEWAYS_CLIENT_ID;
  const clientSecret = process.env.SHAPEWAYS_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error(
      "SHAPEWAYS_CLIENT_ID and SHAPEWAYS_CLIENT_SECRET must be set.",
    );
  }

  // TODO: implement OAuth 1.0 signing for Shapeways. See
  // https://developers.shapeways.com/getting_started for the
  // request_token / access_token dance.
  throw new Error(
    `Shapeways routing not implemented yet. Inputs: modelId=${input.modelId}, qty=${input.quantity}`,
  );
}
