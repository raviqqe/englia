import "@fontsource-variable/inter";
import "@fontsource/ubuntu-mono";
import "./global.scss";
import configuration from "@dictionary/application/configuration";
import buildCsp from "content-security-policy-builder";
import type { JSX, ReactNode } from "react";
import {
  type HeadersFunction,
  Links,
  type LinksFunction,
  Meta,
  type MetaFunction,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { ServiceWorker } from "./ServiceWorker.js";
import { buildQueryRouteHeaders } from "./utility.js";

const contentSecurityPolicy = buildCsp({
  directives: {
    baseUri: ["'none'"],
    defaultSrc: ["'self'", "https:"],
    fontSrc: ["'self'", "data:", "https:"],
    frameAncestors: ["'self'", configuration.domain.main],
    frameSrc: ["'self'", "https:"],
    imgSrc: ["'self'", "data:", "https:"],
    manifestSrc: ["'self'"],
    mediaSrc: ["'none'"],
    objectSrc: ["'none'"],
    reportUri: [configuration.sentry.csp.reportUri],
    scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https:"],
    styleSrc: ["'self'", "'unsafe-inline'", "https:"],
  },
});

export const headers: HeadersFunction = ({ actionHeaders, loaderHeaders }) => {
  const headers = new Headers([
    ["content-security-policy", contentSecurityPolicy],
    ["document-policy", "js-profiling"],
    ["referrer-policy", "same-origin"],
    [
      "strict-transport-security",
      "max-age=63072000; includeSubDomains; preload",
    ],
    ["x-content-type-options", "nosniff"],
    ["x-dns-prefetch-control", "on"],
    ["x-frame-options", "DENY"],
  ]);

  for (const [key, value] of buildQueryRouteHeaders(
    configuration.http.page.cacheAge,
    configuration.http.page.sharedCacheAge,
    configuration.http.page.revalidationAge,
  )) {
    headers.set(key, value);
  }

  for (const dataHeaders of [loaderHeaders, actionHeaders]) {
    const control = dataHeaders.get("cache-control");

    if (control) {
      headers.set("cache-control", control);
    }
  }

  return headers;
};

export const meta: MetaFunction = () => [
  {
    charSet: "utf-8",
  },
  {
    content: "width=device-width,initial-scale=1",
    name: "viewport",
  },
  {
    content: "en",
    httpEquiv: "content-language",
  },
  {
    title: configuration.title,
  },
  {
    content: configuration.description,
    name: "description",
  },
];

export const links: LinksFunction = () => [
  {
    href: "/icon.svg",
    rel: "icon",
    sizes: "any",
    type: "image/svg+xml",
  },
  ...[16, 32, 48, 64].map((size) => ({
    href: `/icon-${size}.png`,
    rel: "icon",
    sizes: `${size}x${size}`,
    type: "image/png",
  })),
  {
    href: "/icon.png",
    rel: "icon",
    sizes: "512x512",
    type: "image/png",
  },
  {
    href: "/apple-touch-icon.png",
    rel: "apple-touch-icon",
  },
  {
    href: "/manifest.json",
    rel: "manifest",
  },
];

export const Layout = ({ children }: { children: ReactNode }): JSX.Element => (
  <html lang="en">
    <head>
      <Meta />
      <Links />
      <script
        data-domain="englia.app"
        defer
        src="https://plausible.io/js/script.outbound-links.js"
      />
      <script
        data-cfasync="false"
        src="https://cmp.gatekeeperconsent.com/min.js"
      />
      <script
        data-cfasync="false"
        src="https://the.gatekeeperconsent.com/cmp.min.js"
      />
      <script async src="//www.ezojs.com/ezoic/sa.min.js" />
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: No other way.
        dangerouslySetInnerHTML={{
          __html:
            "window.ezstandalone = window.ezstandalone || {}; ezstandalone.cmd = ezstandalone.cmd || [];",
        }}
      />
    </head>
    <body>
      {children}
      <ScrollRestoration />
      <Scripts />
      <ServiceWorker />
    </body>
  </html>
);

export default (): JSX.Element => <Outlet />;
