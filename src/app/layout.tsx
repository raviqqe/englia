import { type Metadata } from "next";
import { Inter } from "next/font/google";
import PlausibleProvider from "next-plausible";
import { type ReactNode } from "react";
import { Axe } from "./Axe";
import { FunctionWarmer } from "./FunctionWarmer";
import { ServiceWorker } from "./ServiceWorker";
import configuration from "@/configuration.json";
import "./global.scss";

export const metadata: Metadata = {
  description: configuration.description,
  icons: { icon: "/favicon.svg" },
  keywords: ["Dictionary", "English", "Education"],
  manifest: "/manifest.json",
  title: configuration.name,
};

const gtagScript = `
  window.dataLayer = window.dataLayer || []; 
  function gtag() { dataLayer.push(arguments); }
  gtag('js', new Date()); 
  gtag('config', '${configuration.googleAnalytics.measurementId}');
`;

const font = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <html lang="en">
    <head>
      <PlausibleProvider domain={configuration.domain} />
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${configuration.googleAnalytics.measurementId}`}
      ></script>
      <script>{gtagScript}</script>
    </head>
    <body className={font.className}>{children}</body>
    <ServiceWorker />
    <FunctionWarmer />
    <Axe />
  </html>
);
