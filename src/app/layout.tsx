import { Analytics } from "@vercel/analytics/react";
import classNames from "classnames";
import { type Metadata } from "next";
import { Inter, Ubuntu_Mono } from "next/font/google";
import PlausibleProvider from "next-plausible";
import { type ReactNode } from "react";
import { Axe } from "./Axe";
import { GoogleAnalytics } from "./GoogleAnalytics";
import { ServiceWorker } from "./ServiceWorker";
import configuration from "@/configuration.json";
import Script from "next/script";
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
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3202545350013263"
        crossOrigin="anonymous"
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
