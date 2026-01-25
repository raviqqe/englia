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
  "/definition",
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
      ...[...commonAllowRules, "/antonym", "/synonym"].map(
        (value) => ({ type: "allow", value }) as const,
      ),
      {
        type: "userAgent",
        value: "GoogleBot",
      },
      {
        type: "disallow",
        value: "/",
      },
      ...[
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
      ].map((value) => ({ type: "allow", value }) as const),
      {
        type: "userAgent",
        value: "Claude-SearchBot",
      },
      {
        type: "disallow",
        value: "/",
      },
      ...commonAllowRules.map((value) => ({ type: "allow", value }) as const),
      // spell-checker: disable
      ...[
        "Awario",
        "AwarioRssBot",
        "AwarioSmartBot",
        "Bytespider",
        "DotBot",
        "MJ12bot",
        "SemrushBot",
        "SemrushBot-SA",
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
      {
        type: "sitemap",
        value: new URL("/sitemap.xml", baseUrl).toString(),
      },
    ],
    { appendOnDefaultPolicies: false },
  );
