"use client";

import { ci, productionBuild } from "@/environment";
import { useAsync } from "react-use";

export const Axe = (): null => {
  // Compiling Axe is so expensive that Vercel kills Next.js builds.
  // So we disable it on CI.
  if (ci || productionBuild) {
    return null;
  }

  useAsync(async () => {
    const axe = await import("@axe-core/react");

    await axe.default(await import("react"), await import("react-dom"), 1000);
  }, []);

  return null;
};
