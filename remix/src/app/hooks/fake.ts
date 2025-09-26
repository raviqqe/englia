"use client";

import { useEffect, useState } from "react";

// Do not use useSearchParams from Next.js to keep static rendering.
export const useFake = (): boolean => {
  const [fake, setFake] = useState(false);

  useEffect(() => {
    setFake(!!new URLSearchParams(window.location.search).get("fake"));
  }, []);

  return fake;
};
