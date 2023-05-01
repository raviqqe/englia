import { type MetadataRoute } from "next";
import words from "@/../data/words.json";
import configuration from "@/configuration.json";

export default (): MetadataRoute.Sitemap =>
  [
    "/about",
    "/definition",
    "/example",
    "/history",
    "/list",
    "/flashcard",
    "/profile",
    ...words.map((word) => `/definition/${word}`),
  ].map((path) => ({
    lastModified: new Date(),
    url: new URL(path, `https://${configuration.domain}`).toString(),
  }));
