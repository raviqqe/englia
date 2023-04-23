import classNames from "classnames";
import { type Metadata } from "next";
import { Inter, Ubuntu_Mono } from "next/font/google";
import { type ReactNode } from "react";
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
    <head />
    <body className={classNames(defaultFont.className, monospaceFont.variable)}>
      {children}
    </body>
  </html>
);
