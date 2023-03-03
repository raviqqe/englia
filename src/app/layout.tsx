import { type Metadata } from "next";
import { Inter } from "next/font/google";
import defaultPlausibleProvider from "next-plausible";
import { type ReactNode } from "react";
import { Axe } from "./Axe.js";
import { FunctionWarmer } from "./FunctionWarmer.js";
import { ServiceWorker } from "./ServiceWorker.js";
import configuration from "@/configuration.json";
import "./global.scss";
import { defaultImport } from "default-import";

const PlausibleProvider = defaultImport(defaultPlausibleProvider);

export const metadata: Metadata = {
  description: configuration.description,
  icons: { icon: "/icon.svg" },
  keywords: ["Dictionary", "English", "Education"],
  manifest: "/manifest.json",
  title: configuration.name,
};

const font = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <html lang="en">
    <head>
      <PlausibleProvider domain={configuration.domain} />
    </head>
    <body className={font.className}>{children}</body>
    <ServiceWorker />
    <FunctionWarmer />
    <Axe />
  </html>
);
