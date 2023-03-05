import words from "./data/fuse/words.json" assert { type: "json" };
import configuration from "./src/configuration.json" assert { type: "json" };

/** @type {import('next-sitemap').IConfig} */
export default {
  additionalPaths: () => words.map((word) => ({ loc: `/definitions/${word}` })),
  siteUrl: "https://" + configuration.domain,
  generateRobotsTxt: true,
};
