"use client";

import { useSearchParams } from "next/navigation";

export const useFake = (): boolean => {
  const parameters = useSearchParams();
  console.log("parameters", parameters?.toString());
  console.log("fake", !!parameters?.has("fake"));

  return !!parameters?.has("fake");
};
