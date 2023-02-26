import configuration from "./src/configuration.json";

/** @type {import('next-sitemap').IConfig} */
export default {
  siteUrl: "https://" + configuration.domain,
  generateRobotsTxt: true,
};
