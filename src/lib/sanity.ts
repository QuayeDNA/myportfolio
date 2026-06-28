import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET;

if (!projectId) throw new Error("VITE_SANITY_PROJECT_ID is not set");
if (!dataset) throw new Error("VITE_SANITY_DATASET is not set");

const isDev = import.meta.env.DEV;

export const client = createClient({
  projectId,
  dataset,
  ...(isDev
    ? { apiHost: "http://localhost:5173/sanity-api", useProjectHostname: false }
    : {}),
  useCdn: false,
  apiVersion: "2024-01-01",
});

const builder = imageUrlBuilder(client);

export function imageUrl(source: SanityImageSource) {
  return builder.image(source);
}
