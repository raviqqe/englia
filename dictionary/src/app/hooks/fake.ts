"use client";

import { useState } from "react";
import { useEffectOnce } from "react-use";

// Do not use useSearchParams from Next.js to keep static rendering.
export const useFake = (): boolean => {
  const [fake, setFake] = useState(false);

  useEffectOnce(() => {
    setFake(!!new URLSearchParams(window.location.search).get("fake"));
  });

  return fake;
};
