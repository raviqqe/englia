"use client";

import { useRouter } from "next/navigation.js";
import { useCallback, useEffect } from "react";

export const useLinkClick = (href: string): (() => void) => {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(href);
  }, [href, router]);

  return useCallback(() => router.push(href), [href, router]);
};
