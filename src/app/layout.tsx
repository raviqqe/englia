import { type Metadata } from "next";
import { Inter } from "next/font/google";
import PlausibleProvider from "next-plausible";
import { type ReactNode } from "react";
import { Axe } from "./Axe";
import { ServiceWorker } from "./ServiceWorker";
import configuration from "@/configuration.json";
import "./global.scss";

export const metadata: Metadata = {
  description: configuration.description,
  icons: {
    apple: "/apple-touch-icon.png",
    icon: "/icon.svg",
  },
  manifest: "/manifest.json",
  title: configuration.title,
};

const font = Inter({ subsets: ["latin"] });

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <html lang="en">
    <head />
    <body className={font.className}>{children}</body>
    <ServiceWorker />
    <Axe />
    <PlausibleProvider domain={configuration.domain} />
  </html>
);
