import { type MetadataRoute } from "next";
import words from "@/../data/words.json";
import configuration from "@/configuration.json";

export const runtime = "experimental-edge";

const lastModified = new Date();

export default (): MetadataRoute.Sitemap =>
  [
    "/about",
    "/definition",
    "/synonym",
    "/example",
    "/history",
    "/list",
    "/flashcard",
    "/profile",
    ...words.map((word) => `/definition/${encodeURIComponent(word)}`),
  ].map((path) => ({
    lastModified,
    url: new URL(path, `https://${configuration.domain}`).toString(),
  }));
