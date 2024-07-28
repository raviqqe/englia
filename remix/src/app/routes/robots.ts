import * as configuration from "@dictionary/application/configuration";
import { type MetadataRoute } from "next";
import { generateSitemaps } from "./sitemap.js";

const commonAllowRules = [
  "/about",
  "/icon.svg",
  "/sitemap",
  "/api/og/*",
  "/ads.txt",
  // spell-checker: disable-next-line
  "/seobilityverify_*.html",
];

export default (): MetadataRoute.Robots => ({
  rules: [
    {
      allow: [...commonAllowRules, "/antonym", "/definition", "/synonym"],
      disallow: "/",
      userAgent: "*",
    },
    {
      allow: commonAllowRules,
      disallow: "/",
      userAgent: "GoogleBot",
    },
    {
      disallow: "/",
      // spell-checker: disable-next-line
      userAgent: ["ByteSpider", "DotBot", "Mj12Bot", "SemrushBot"],
    },
  ],
  sitemap: generateSitemaps().map(
    ({ id }) => `https://${configuration.domain.main}/sitemap/${id}.xml`,
  ),
});
