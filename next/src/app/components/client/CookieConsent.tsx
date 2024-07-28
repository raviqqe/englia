"use client";

import * as configuration from "@dictionary/application/configuration";
import { useEffect } from "react";
import { useLocalStorage } from "react-use";
import { toast } from "@/app/utility/client.js";

export const CookieConsent = (): null => {
  const [displayed, setDisplayed] = useLocalStorage(
    "cookie-consent-displayed",
    false,
  );

  useEffect(() => {
    if (!displayed) {
      toast(`${configuration.name} uses cookies to improve user experience.`, {
        permanent: true,
      });
      setDisplayed(true);
    }
  }, [displayed, setDisplayed]);

  return null;
};
