import { type Metadata } from "next";
import { Inter } from "next/font/google";
import PlausibleProvider from "next-plausible";
import { type ReactNode } from "react";
import { Axe } from "./Axe";
import { FunctionWarmer } from "./FunctionWarmer";
import { GoogleAnalytics } from "./GoogleAnalytics";
import configuration from "@/configuration.json";
import { ServiceWorker } from "./ServiceWorker";
import "./global.scss";

export const metadata: Metadata = {
  description: configuration.description,
  icons: { icon: "/favicon.svg" },
  keywords: ["Dictionary", "English", "Education"],
  manifest: "/manifest.json",
  title: configuration.title,
};

const font = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <html lang="en">
    <head />
    <body className={font.className}>{children}</body>
    <ServiceWorker />
    <FunctionWarmer />
    <Axe />
    <PlausibleProvider domain={configuration.domain} />
    <GoogleAnalytics />
  </html>
);
