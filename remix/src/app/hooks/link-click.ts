import { useNavigate } from "react-router";
import { useCallback } from "react";

export const useLinkClick = (href: string): (() => void) => {
  const navigate = useNavigate();

  return useCallback(() => navigate(href), [href, navigate]);
};
