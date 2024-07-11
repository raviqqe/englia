import configuration from "@dictionary/application/configuration";
import { type MetadataRoute } from "next";
import { generateSitemaps } from "./sitemap.js";

export default (): MetadataRoute.Robots => ({
  rules: [
    {
      allow: [
        "/about",
        "/antonym",
        "/definition",
        "/icon.svg",
        "/sitemap",
        "/synonym",
        "/api/og/*",
        "/ads.txt",
        "/seobilityverify_*.html",
      ],
      disallow: "/",
      userAgent: "*",
    },
    {
      userAgent: "GoogleBot",
      allow: "/about",
      disallow: "/",
    },
    {
      disallow: "/",
      userAgent: ["ByteSpider", "DotBot", "Mj12Bot", "SemrushBot"],
    },
  ],
  sitemap: generateSitemaps().map(
    ({ id }) => `https://${configuration.domain.main}/sitemap/${id}.xml`,
  ),
});
