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
import { ServiceWorker } from "./ServiceWorker.jsx";
import { Axe } from "./Axe.jsx";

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
