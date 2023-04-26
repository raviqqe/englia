import configuration from "./src/configuration.json" assert { type: "json" };

/** @type {import('next-sitemap').IConfig} */
export default {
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
    ],
  },
};
