import configuration from "@dictionary/application/configuration";
import words from "@/../data/words.json";
import { range } from "@raviqqe/loscore";
import { type MetadataRoute } from "next";

const paths = [
  "/about",
  "/definition",
  "/synonym",
  "/example",
  "/history",
  "/list",
  "/flashcard",
  "/profile",
  ...words.map((word) => `/definition/${encodeURIComponent(word)}`),
];

export const generateSitemaps = () =>
  [...range(paths.length / configuration.sitemap.size)].map((id) => ({ id }));

export default ({ id }: { id: number }): MetadataRoute.Sitemap =>
  paths
    .slice(
      id * configuration.sitemap.size,
      (id + 1) * configuration.sitemap.size,
    )
    .map((path) => ({
      lastModified: new Date(),
      url: new URL(path, `https://${configuration.domain.main}`).toString(),
    }));
