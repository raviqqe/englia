"use client";

import { useCallback } from "react";
import { useNavigate } from "react-router";

export const useLinkClick = (href: string): (() => Promise<void>) => {
  const navigate = useNavigate();

  return useCallback(async () => {
    await navigate(href);
  }, [href, navigate]);
};
