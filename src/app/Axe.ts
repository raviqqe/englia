"use client";

import { useAsync } from "react-use";

export const Axe = (): null => {
  useAsync(async () => {
    if (process.env.NODE_ENV === "production") {
      return;
    }

    const axe = await import("@axe-core/react");

    await axe.default(await import("react"), await import("react-dom"), 1000);
  }, []);

  return null;
};
