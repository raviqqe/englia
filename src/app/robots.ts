import { type MetadataRoute } from "next";
import configuration from "@/configuration.json";

export const runtime = "experimental-edge";

export default (): MetadataRoute.Robots => ({
  rules: [
    {
      disallow: "/",
      userAgent: "*",
    },
    {
      allow: "/sitemap*.xml",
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
  sitemap: `https://${configuration.domain}/sitemap.xml`,
});
