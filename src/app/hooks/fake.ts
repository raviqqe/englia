"use client";

import { useSearchParam } from "react-use";

// Do not use useSearchParams from Next.js to keep static rendering.
export const useFake = (): boolean => !!useSearchParam("fake");
