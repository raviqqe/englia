import classNames from "classnames";
import Script from "next/script";
import styles from "./GoogleAd.module.scss";

interface Props {
  className?: string;
}

export const GoogleAd = ({ className }: Props): JSX.Element => (
  <div>
    <Script
      crossOrigin="anonymous"
      defer
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3202545350013263"
    />
    <ins
      className={classNames("adsbygoogle", styles.light, className)}
      data-ad-client="ca-pub-3202545350013263"
      data-ad-format="fluid"
      data-ad-layout-key="-gw-3+1f-3d+2z"
      data-ad-slot="2728804108"
    ></ins>
    <ins
      className={classNames("adsbygoogle", styles.dark, className)}
      data-ad-client="ca-pub-3202545350013263"
      data-ad-format="fluid"
      data-ad-layout-key="-gw-3+1f-3d+2z"
      data-ad-slot="9481876726"
    ></ins>
    <Script id="google-ad">
      {"(adsbygoogle = window.adsbygoogle || []).push({});"}
    </Script>
  </div>
);
