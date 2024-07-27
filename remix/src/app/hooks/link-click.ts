import { useNavigate } from "@remix-run/react";
import { useCallback } from "react";

export const useLinkClick = (href: string): (() => void) => {
  const navigate = useNavigate();

  // TODO Trigger a prefetch.

  return useCallback(() => navigate(href), [href, navigate]);
};
