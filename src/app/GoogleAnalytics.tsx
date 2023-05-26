import { defaultImport } from "default-import";
import defaultScript from "next/script.js";

const Script = defaultImport(defaultScript);

interface Props {
  measurementId: string;
}

export const GoogleAnalytics = ({ measurementId }: Props): JSX.Element => (
  <>
    <Script
      defer
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
    />
    <Script id="google-analytics">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());

        gtag("config", "${measurementId}");
        gtag("consent", "default", {
          "ad_storage": "denied",
          "analytics_storage": "denied",
          "personalization_storage": "denied",
        });
      `}
    </Script>
  </>
);
