import { type MetadataRoute } from "next";
import configuration from "@/configuration.json";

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
      userAgent: "Googlebot",
    },
  ],
  sitemap: `https://${configuration.domain}/sitemap.xml`,
});
