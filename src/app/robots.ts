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
      // spell-checker: disable-next-line
      allow: "/seobilityverify_*.html",
      userAgent: "*",
    },
    {
      allow: "/$",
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
      disallow: "/$",
      // spell-checker: disable-next-line
      userAgent: "Googlebot",
    },
    {
      disallow: "/definition",
      // spell-checker: disable-next-line
      userAgent: "Googlebot",
    },
  ],
  sitemap: `https://${configuration.domain}/sitemap.xml`,
});
