import { useCallback } from "react";
import { useNavigate } from "react-router";

export const useLinkClick = (href: string): (() => Promise<void> | void) => {
  const navigate = useNavigate();

  return useCallback(() => navigate(href), [href, navigate]);
};
