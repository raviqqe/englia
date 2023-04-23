"use client";

import { useSearchParam } from "react-use";

export const useFake = (): boolean => !!useSearchParam("fake");
