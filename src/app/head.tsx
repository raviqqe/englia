import Script from "next/script";
import configuration from "@/configuration.json";

// TODO Use metadata.
export default (): JSX.Element => (
  <>
    <link href="/manifest.json" rel="manifest" />
    <Script
      data-domain={configuration.domain}
      defer={true}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  </>
);
