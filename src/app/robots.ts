import { type MetadataRoute } from "next";
import configuration from "@/configuration.json";

// TODO Revert removal of entries.
export default (): MetadataRoute.Robots => ({
  rules: [],
  sitemap: `https://${configuration.domain}/sitemap.xml`,
});
