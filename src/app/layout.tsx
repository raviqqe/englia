import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import "./global.scss";
import configuration from "@/configuration.json";
import { ServiceWorker } from "./ServiceWorker";

export const metadata = {
  creator: "Yota Toyama",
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
  </html>
);
