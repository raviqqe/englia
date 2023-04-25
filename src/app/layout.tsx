// eslint-disable-next-line import/extensions
import { Analytics } from "@vercel/analytics/react";
import classNames from "classnames";
import { defaultImport } from "default-import";
import { type Metadata } from "next";
import { Inter, Ubuntu_Mono } from "next/font/google";
import defaultScript from "next/script.js";
import defaultPlausibleProvider from "next-plausible";
import { type ReactNode } from "react";
import { Axe } from "./Axe.js";
import { GoogleAnalytics } from "./GoogleAnalytics.jsx";
import { ServiceWorker } from "./ServiceWorker.jsx";
import configuration from "@/configuration.json";
import "./global.scss";

const PlausibleProvider = defaultImport(defaultPlausibleProvider);
const Script = defaultImport(defaultScript);

export const metadata: Metadata = {
  description: configuration.description,
  icons: {
    apple: "/apple-touch-icon.png",
    icon: "/icon.svg",
  },
  manifest: "/manifest.json",
  title: configuration.title,
};

const monospaceFont = Ubuntu_Mono({
  subsets: ["latin"],
  variable: "--monospace-font",
  weight: "400",
});
const defaultFont = Inter({ subsets: ["latin"] });

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <html lang="en">
    <head>
      <Script
        async
        crossOrigin="anonymous"
        src={configuration.adSense.script}
      />
    </head>
    <body className={classNames(defaultFont.className, monospaceFont.variable)}>
      {children}
    </body>
    <ServiceWorker />
    <Axe />
    <PlausibleProvider domain={configuration.domain} />
    <GoogleAnalytics />
    <Analytics />
  </html>
);
