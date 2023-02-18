import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import "./global.scss";
import { ServiceWorker } from "./ServiceWorker";
import configuration from "@/configuration.json";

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
    <script
      data-domain="dictionary.code2d.org"
      defer
      src="https://plausible.io/js/script.js"
    ></script>
  </html>
);
