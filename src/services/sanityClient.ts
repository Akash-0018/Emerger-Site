import "server-only";
import { createClient, type SanityClient } from "@sanity/client";

/**
 * Server-only Sanity client. The read token never reaches the browser:
 * all env vars here are deliberately NOT prefixed with NEXT_PUBLIC_.
 */
const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET;
const token = process.env.SANITY_API_READ_TOKEN;
const apiVersion = process.env.SANITY_API_VERSION ?? "2025-02-19";

export const isSanityConfigured = Boolean(projectId && dataset);

let client: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured || !projectId || !dataset) {
    return null;
  }
  if (!client) {
    client = createClient({
      projectId,
      dataset,
      apiVersion,
      token,
      // A token is needed to read a private dataset; without one, use the CDN.
      useCdn: !token,
      perspective: "published",
    });
  }
  return client;
}
