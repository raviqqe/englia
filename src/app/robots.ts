import { type MetadataRoute } from "next";
import configuration from "@/configuration.json";

// TODO Enable entries.
export default (): MetadataRoute.Robots => ({
  rules: [],
  sitemap: `https://${configuration.domain}/sitemap.xml`,
});
