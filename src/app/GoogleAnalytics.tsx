import Script from "next/script";

interface Props {
  measurementId: string;
}

export const GoogleAnalytics = ({ measurementId }: Props): JSX.Element => (
  <>
    <Script
      defer
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="worker"
    />
    <Script id="google-analytics" strategy="worker">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());

        gtag("config", "${measurementId}");
      `}
    </Script>
  </>
);
