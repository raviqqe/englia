import { MetadataRoute } from "next";
import words from "@/../data/words.json";
import configuration from "@/configuration.json";

export default (): MetadataRoute.Sitemap =>
  ["/about", "/definition", ...words.map((word) => `/definition/${word}`)].map(
    (path) => ({
      url: new URL(path, `https://${configuration.domain}`).toString(),
      lastModified: new Date(),
    })
  );
