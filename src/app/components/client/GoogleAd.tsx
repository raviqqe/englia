"use client";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface Props {
  className?: string;
}

export const GoogleAd = (_: Props): null => null;
