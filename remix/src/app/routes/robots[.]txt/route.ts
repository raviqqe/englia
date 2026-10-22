import { generateRobotsTxt } from "@nasa-gcn/remix-seo";
import { baseUrl } from "~/environment.js";

const commonAllowRules = [
  "/$",
  "/*.png$",
  "/*.svg$",
  "/*.webp$",
  "/*.woff$",
  "/*.woff2$",
  "/about",
  "/ads.txt",
  "/api/og/",
  "/assets/",
  "/sitemap",
  // spell-checker: disable-next-line
  "/seobilityverify_*.html",
];

export const loader = (): Promise<Response> =>
  generateRobotsTxt(
    [
      {
        type: "userAgent",
        value: "*",
      },
      {
        type: "disallow",
        value: "/",
      },
      ...[...commonAllowRules, "/definition", "/antonym", "/synonym"].map(
        (value) => ({ type: "allow", value }) as const,
      ),
      {
        type: "crawlDelay",
        value: "100",
      },
      // spell-checker: disable
      ...[
        "AhrefsBot",
        "Amzn-SearchBot",
        "Awario",
        "AwarioRssBot",
        "AwarioSmartBot",
        "Baiduspider",
        "Bytespider",
        "DotBot",
        "MJ12bot",
        "SemrushBot",
        "SemrushBot-SA",
        "Sogou web spider",
        "YandexBot",
      ].map(
        // spell-checker: enable
        (value) =>
          ({
            type: "userAgent",
            value,
          }) as const,
      ),
      {
        type: "disallow",
        value: "/",
      },
      ...commonAllowRules.map((value) => ({ type: "allow", value }) as const),
      {
        type: "sitemap",
        value: new URL("/sitemap.xml", baseUrl).toString(),
      },
    ],
    { appendOnDefaultPolicies: false },
  );
