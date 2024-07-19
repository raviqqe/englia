import "@fontsource-variable/ubuntu-sans-mono";
import "@fontsource-variable/inter";
import "./global.scss";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { type ReactNode } from "react";
import { ServiceWorker } from "./routes/ServiceWorker.jsx";

export const Layout = ({ children }: { children: ReactNode }): JSX.Element => (
  <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta content="en" httpEquiv="content-language" />
      <link rel="icon" href="/icon.svg" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />
      <Meta />
      <Links />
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
