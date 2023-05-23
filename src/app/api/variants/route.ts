import { z } from "zod";
import { wordVariantLister } from "@/main/server";
import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities";

export const GET = query(
  z.string(),
  z.array(z.string()),
  (word: string) => wordVariantLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/variants",
  }
);
