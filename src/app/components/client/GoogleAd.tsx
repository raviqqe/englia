"use client";

import classNames from "classnames";
import { useEffectOnce } from "react-use";
import styles from "./GoogleAd.module.scss";
import { useSettings } from "@/app/hooks";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface Props {
  className?: string;
}

export const GoogleAd = ({ className }: Props): JSX.Element => {
  const { subscribed, loading } = useSettings();
  useEffectOnce(() => {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  });

  return (
    <ins
      className={classNames(styles.container, "adsbygoogle", className)}
      data-ad-client="ca-pub-3202545350013263"
      data-ad-format="fluid"
      data-ad-layout-key="-gw-3+1f-3d+2z"
      data-ad-slot="2728804108"
      style={{ display: subscribed || loading.subscribed ? "none" : "block" }}
    />
  );
};
