import { Inter } from "next/font/google";
import PlausibleProvider from "next-plausible";
import { ReactNode } from "react";
import { ServiceWorker } from "./ServiceWorker";
import configuration from "@/configuration.json";
import "./global.scss";
import { Metadata } from "next";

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
  </html>
);
