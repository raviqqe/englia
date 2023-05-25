import { Analytics } from "@vercel/analytics/react";
import classNames from "classnames";
import { defaultImport } from "default-import";
import { type Metadata } from "next";
import { Inter, Ubuntu_Mono } from "next/font/google";
import defaultScript from "next/script.js";
import { type ReactNode } from "react";
import { GoogleAnalytics } from "./GoogleAnalytics.jsx";
import { ServiceWorker } from "./ServiceWorker.jsx";
import configuration from "@/configuration.json";
import "./global.scss";

const Script = defaultImport(defaultScript);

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
        data-domain={configuration.domain}
        defer
        src="https://plausible.io/js/script.js"
        strategy="afterInteractive"
      />
      <Script
        crossOrigin="anonymous"
        defer
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${configuration.adSense.client}`}
        strategy="afterInteractive"
      />
      <GoogleAnalytics
        measurementId={configuration.googleAnalytics.measurementId}
      />
      <Script defer strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "h9gn88tomq");
        `}
      </Script>
    </head>
    <body className={classNames(defaultFont.className, monospaceFont.variable)}>
      {children}
    </body>
    <ServiceWorker />
    <Analytics />
  </html>
);
