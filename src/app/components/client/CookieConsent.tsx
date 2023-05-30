"use client";

import { toast } from "@/app/utility/client.js";
import { useEffect } from "react";
import { useLocalStorage } from "react-use";

export const CookieConsent = (): null => {
  const [displayed, setDisplayed] = useLocalStorage(
    "cookie-consent-displayed",
    false
  );

  useEffect(() => {
    if (!displayed) {
      toast("This website uses essential cookies to improve user experience.", {
        permanent: true,
      });
      setDisplayed(true);
    }
  }, [displayed]);

  return null;
};
