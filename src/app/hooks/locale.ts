"use client";

import { useState } from "react";
import { useEffectOnce } from "react-use";

export const useLocale = (): string => {
  const [locale, setLocale] = useState("en");

  useEffectOnce(() => {
    setLocale(window.navigator.language);
  });

  return locale;
};
