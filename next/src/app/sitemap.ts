import configuration from "@dictionary/application/configuration";
import { type MetadataRoute } from "next";
import words from "@/../data/words.json";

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
    url: new URL(path, `https://${configuration.domain.main}`).toString(),
  }));
