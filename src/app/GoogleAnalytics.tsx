import Script from "next/script";
import { Partytown } from "@builder.io/partytown/react";

interface Props {
  measurementId: string;
}

export const GoogleAnalytics = ({ measurementId }: Props): JSX.Element => (
  <>
    <Partytown
      debug={true}
      forward={["dataLayer.push"]}
      lib="/_next/static/~partytown/"
    />
    <Script
      async
      src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"
      strategy="worker"
    />
    <Script strategy="worker">
      {`
				window.dataLayer = window.dataLayer || [];
				window.gtag = () => { dataLayer.push(arguments); };
				gtag("js", new Date());
				gtag("config", "${measurementId}");
			`}
    </Script>
  </>
);
