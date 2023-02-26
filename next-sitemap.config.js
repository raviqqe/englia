import configuration from "./src/configuration.json" assert { type: "json" };

/** @type {import('next-sitemap').IConfig} */
export default {
  siteUrl: "https://" + configuration.domain,
  generateRobotsTxt: true,
};
