/**
 * MedusaJS Storefront client.
 *
 * In production this should be a real `@medusajs/medusa-js` Medusa
 * instance pointed at your Medusa server. For local development /
 * scaffolding the wrapper below provides the minimum surface
 * (`orders.complete`) so the /api/checkout route compiles.
 */

import Medusa from "@medusajs/medusa-js";

const baseUrl = process.env.MEDUSA_BACKEND_URL;

export const medusaClient = baseUrl
  ? new Medusa({ baseUrl, maxRetries: 2 })
  : null;

export function requireMedusa(): NonNullable<typeof medusaClient> {
  if (!medusaClient) {
    throw new Error(
      "MEDUSA_BACKEND_URL is not set. Add it to .env.local before using the checkout route.",
    );
  }
  return medusaClient;
}
