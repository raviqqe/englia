import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import "./global.scss";
import { ServiceWorker } from "./ServiceWorker";
import configuration from "@/configuration.json";
import Script from "next/script";

export const metadata = {
  description: configuration.description,
  icons: { icon: "/icon.svg" },
  keywords: ["Dictionary", "English", "Education"],
  title: configuration.name,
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
    <Script
      data-domain={configuration.domain}
      defer={true}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  </html>
);
