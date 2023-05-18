import { type MetadataRoute } from "next";
import configuration from "@/configuration.json.js";

// TODO Revert removal of entries.
export default (): MetadataRoute.Robots => ({
  rules: [],
  sitemap: `https://${configuration.domain}/sitemap.xml`,
});
