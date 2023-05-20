"use client";

import configuration from "@/configuration.json";
import Script from "next/script";

export const GoogleAnalytics = (): JSX.Element => (
  <>
    <Script
      async
      strategy="worker"
      src="https://www.googletagmanager.com/gtag/js?id=${configuration.googleAnalytics.measurementId}"
    />
    <Script>
      {`
				window.dataLayer = window.dataLayer || [];
				function gtag(){dataLayer.push(arguments);}
				gtag('js', new Date());

			gtag('config', '${configuration.googleAnalytics.measurementId}');
			`}
    </Script>
  </>
);
