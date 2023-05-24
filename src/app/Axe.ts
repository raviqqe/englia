"use client";

import { useAsync } from "react-use";
import { productionBuild } from "@/environment";

export const Axe = (): null => {
  useAsync(async () => {
    if (productionBuild) {
      return;
    }

    const axe = await import("@axe-core/react");

    await axe.default(await import("react"), await import("react-dom"), 1000);
  }, []);

  return null;
};
