"use client";

import { useAsync } from "react-use";
import { productionBuild } from "@/environment.js";

// Compiling Axe is so expensive that Vercel kills Next.js builds.
// So we disable it by default.
export const Axe = (): null => {
  useAsync(async () => {
    if (productionBuild) {
      return;
    }

    const axe = await import("@axe-core/react");

    await axe.default.default(
      await import("react"),
      await import("react-dom"),
      1000,
    );
  }, []);

  return null;
};
