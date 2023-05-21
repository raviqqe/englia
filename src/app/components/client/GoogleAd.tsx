"use client";

import classNames from "classnames";
import styles from "./GoogleAd.module.scss";
import { useSettings } from "@/app/hooks";
import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface Props {
  className?: string;
}

export const GoogleAd = ({ className }: Props): JSX.Element | null => {
  const { subscribed, loading } = useSettings();
  const enabled = !subscribed && !loading.subscribed;

  useEffect(() => {
    if (enabled) {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  }, [enabled]);

  return enabled ? (
    <ins
      className={classNames(styles.container, "adsbygoogle", className)}
      data-ad-client="ca-pub-3202545350013263"
      data-ad-format="fluid"
      data-ad-layout-key="-gw-3+1f-3d+2z"
      data-ad-slot="2728804108"
      style={{ display: "block" }}
    />
  ) : null;
};
