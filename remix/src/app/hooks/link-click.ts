import { useCallback } from "react";
import { useNavigate } from "react-router";

export const useLinkClick = (href: string): (() => void) => {
  const navigate = useNavigate();

  return useCallback(() => navigate(href), [href, navigate]);
};
