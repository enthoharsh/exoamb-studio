import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";

if (!projectId) {
  throw new Error(
    "Missing SANITY_STUDIO_PROJECT_ID. Add it in apps/studio/.env and restart `npm run dev`.",
  );
}

export default defineConfig({
  name: "default",
  title: "Exoamb Travels Studio",
  projectId,
  dataset,
  // Required: without this, Studio has no “desk” and defaults to other tools (e.g. Releases).
  plugins: [structureTool()],
  // Optional: hide Content Releases calendar for a simpler editor; set true if you use scheduled releases.
  releases: {
    enabled: false,
  },
  schema: {
    types: schemaTypes,
  },
});
