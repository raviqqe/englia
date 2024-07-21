import "@fontsource-variable/inter";
import "@fontsource/ubuntu-mono";
import "./global.scss";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { type ReactNode } from "react";
import { Axe } from "./Axe.js";
import { ServiceWorker } from "./ServiceWorker.js";
import builder from "content-security-policy-builder";
import configuration from "@dictionary/application/configuration";
import { HeadersFunction, LinksFunction } from "@remix-run/cloudflare";

const contentSecurityPolicy = builder({
  directives: {
    defaultSrc: ["'self'", "https:"],
    manifestSrc: ["'self'"],
    imgSrc: ["'self'", "data:", "https:"],
    fontSrc: ["'self'", "data:", "https:"],
    styleSrc: ["'self'", "'unsafe-inline'", "https:"],
    scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https:"],
    frameSrc: ["'self'", "https:"],
    frameAncestors: [
      "'self'",
      "localhost:*",
      configuration.domain.main,
      "*.vercel.app",
    ],
    mediaSrc: ["'none'"],
    objectSrc: ["'none'"],
    baseUri: ["'none'"],
    reportUri: [configuration.sentry.csp.reportUri],
  },
});

export const headers: HeadersFunction = () =>
  new Headers([
    ["content-security-policy", contentSecurityPolicy],
    ["referrer-policy", "same-origin"],
    [
      "strict-transport-security",
      "max-age=63072000; includeSubDomains; preload",
    ],
    ["x-content-type-options", "nosniff"],
    ["x-dns-prefetch-control", "on"],
    ["x-frame-options", "DENY"],
    ["document-policy", "js-profiling"],
  ]);

export const links: LinksFunction = () => [
  {
    href: "/icon.svg",
    rel: "icon",
  },
  {
    href: "/apple-touch-icon.png",
    rel: "apple-touch-icon",
  },
];

export const Layout = ({ children }: { children: ReactNode }): JSX.Element => (
  <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta content="en" httpEquiv="content-language" />
      <link href="/icon.svg" rel="icon" />
      <link href="/apple-touch-icon.png" rel="apple-touch-icon" />
      <link href="/manifest.json" rel="manifest" />
      <Meta />
      <Links />
    </head>
    <body>
      {children}
      <ScrollRestoration />
      <Scripts />
      <ServiceWorker />
      <Axe />
    </body>
  </html>
);

export default (): JSX.Element => <Outlet />;
