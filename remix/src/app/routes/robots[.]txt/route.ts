import { baseUrl } from "~/environment.js";

interface RobotsPolicy {
  type: "allow" | "crawl-delay" | "disallow" | "sitemap" | "user-agent";
  value: string;
}

const renderPolicies = (policies: RobotsPolicy[]): string =>
  policies.map(({ type, value }) => `${type}: ${value}\n`).join("");

const allowRules = [
  "/*.png$",
  "/*.svg$",
  "/*.webp$",
  "/*.woff$",
  "/*.woff2$",
  "/about",
  "/api/og/",
  "/assets/",
  "/sitemap",
  // spell-checker: disable-next-line
  "/seobilityverify_*.html",
].map((value) => ({ type: "allow", value }) as const);

export const loader = (): Response =>
  new Response(
    renderPolicies([
      {
        type: "user-agent",
        value: "*",
      },
      {
        type: "disallow",
        // Cloudflare prepends a rule that allows everything for all bots, and
        // the longest rule wins.
        value: "/*",
      },
      ...allowRules,
      {
        type: "crawl-delay",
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
            type: "user-agent",
            value,
          }) as const,
      ),
      {
        type: "disallow",
        value: "/",
      },
      ...allowRules,
      {
        type: "sitemap",
        value: new URL("/sitemap.xml", baseUrl).toString(),
      },
    ]),
    { headers: { "content-type": "text/plain" } },
  );
