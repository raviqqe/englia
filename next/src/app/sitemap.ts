import configuration from "@dictionary/application/configuration";
import { range } from "@raviqqe/loscore";
import { type MetadataRoute } from "next";
import words from "@/../data/words.json";

const paths: string[] = [
  "/about",
  "/antonym",
  "/definition",
  "/example",
  "/flashcard",
  "/history",
  "/list",
  "/profile",
  "/synonym",
  ...["definition", "synonym", "antonym"].flatMap((path) =>
    words.map((word) => `/${path}/${encodeURIComponent(word)}`),
  ),
];

export const generateSitemaps = (): { id: number }[] =>
  [...range(Math.ceil(paths.length / configuration.sitemap.size))].map(
    (id) => ({ id }),
  );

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
