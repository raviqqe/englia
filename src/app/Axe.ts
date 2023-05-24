"use client";

import { useAsync } from "react-use";
import { ci, productionBuild } from "@/environment";

// Compiling Axe is so expensive that Vercel kills Next.js builds.
// So we disable it on CI.
export const Axe =
  ci || productionBuild
    ? (): null => null
    : (): null => {
        useAsync(async () => {
          const axe = await import("@axe-core/react");

          await axe.default(
            await import("react"),
            await import("react-dom"),
            1000
          );
        }, []);

        return null;
      };
