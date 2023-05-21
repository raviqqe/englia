"use client";

import classNames from "classnames";
import styles from "./GoogleAd.module.scss";
import { useSettings } from "@/app/hooks";
import { errorReporter } from "@/main/client";
import { useAsync } from "react-use";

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

  useAsync(async () => {
    if (enabled) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        await errorReporter.report(error);
      }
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
