import configuration from "@dictionary/application/configuration";
import { type MetadataRoute } from "next";
import { generateSitemaps } from "./sitemap.js";

export default (): MetadataRoute.Robots => ({
  rules: [
    {
      disallow: "/",
      userAgent: "*",
    },
    {
      allow: "/icon.svg",
      userAgent: "*",
    },
    {
      allow: "/sitemap/*.xml",
      userAgent: "*",
    },
    {
      allow: "/api/og/*",
      userAgent: "*",
    },
    {
      allow: "/ads.txt",
      userAgent: "*",
    },
    {
      // spell-checker: disable-next-line
      allow: "/seobilityverify_*.html",
      userAgent: "*",
    },
    {
      allow: "/about",
      userAgent: "*",
    },
    {
      allow: "/definition",
      userAgent: "*",
    },
    {
      disallow: "/definition",
      // spell-checker: disable-next-line
      userAgent: "Googlebot",
    },
    {
      disallow: "/",
      // spell-checker: disable-next-line
      userAgent: ["Bytespider", "DotBot", "MJ12bot", "SemrushBot"],
    },
  ],
  sitemap: generateSitemaps().map(
    ({ id }) => `https://${configuration.domain.main}/sitemap/${id}.xml`,
  ),
});
