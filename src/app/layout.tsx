import { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import configuration from "@/configuration.json";
import "./global.scss";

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
    <head />
    <body className={font.className}>{children}</body>
  </html>
);
