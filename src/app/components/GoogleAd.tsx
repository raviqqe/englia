import Script from "next/script";

export const GoogleAd = (): JSX.Element => (
  <>
    <Script
      defer
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3202545350013263"
      crossOrigin="anonymous"
    />
    <ins
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client="ca-pub-3202545350013263"
      data-ad-slot="7296936201"
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
    <Script>{`(adsbygoogle = window.adsbygoogle || []).push({});`}</Script>
  </>
);
