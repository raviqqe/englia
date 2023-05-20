import Script from "next/script";

interface Props {
  measurementId: string;
}

export const GoogleAnalytics = ({ measurementId }: Props): JSX.Element => (
  <>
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
    <Script data-partytown-config>
      {`
				partytown = {
					lib: "/_next/static/~partytown/",
					forward: ["gtag"]           
				};
			`}
    </Script>
  </>
);
