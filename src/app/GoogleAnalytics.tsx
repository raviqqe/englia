import Script from "next/script";

interface Props {
  measurementId: string;
}

export const GoogleAnalytics = ({ measurementId }: Props): JSX.Element => (
  <>
    <Script
      async
      strategy="worker"
      src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"
    />
    <Script>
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
