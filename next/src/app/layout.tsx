import * as configuration from "@dictionary/application/configuration";
import classNames from "classnames";
import { type Metadata } from "next";
import { Inter, Ubuntu_Mono } from "next/font/google";
import { type ReactNode } from "react";
import { ServiceWorker } from "./ServiceWorker.jsx";
import "./global.css";

export const runtime = "edge";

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
      <meta content="en" httpEquiv="content-language" />
    </head>
    <body className={classNames(defaultFont.className, monospaceFont.variable)}>
      {children}
    </body>
    <ServiceWorker />
  </html>
);
