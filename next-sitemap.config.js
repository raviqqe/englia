import words from "./data/words.json" assert { type: "json" };
import configuration from "./src/configuration.json" assert { type: "json" };

/** @type {import('next-sitemap').IConfig} */
export default {
  additionalPaths: () =>
    words.map((word) => ({
      loc: `/definition/${word}`,
      lastmod: new Date().toISOString(),
      changefreq: "weekly",
    })),
  siteUrl: "https://" + configuration.domain,
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        disallow: "/",
      },
      {
        userAgent: "*",
        allow: "/sitemap*.xml",
      },
      {
        userAgent: "*",
        allow: "/seobilityverify_*.html",
      },
      {
        userAgent: "*",
        allow: "/about",
      },
      {
        userAgent: "*",
        allow: "/definition",
      },
      {
        userAgent: "googlebot",
        disallow: "/definition",
      },
    ],
  },
};
