"use client";

import { useSearchParams } from "next/navigation";

export const useFake = (): boolean => {
  const parameters = useSearchParams();

  return !!parameters?.has("fake");
};
