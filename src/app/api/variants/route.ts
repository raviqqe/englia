import { z } from "zod";
import { wordVariantLister } from "@/main/server";
import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities";

export const GET = query(
  z.string(),
  z.array(z.string()),
  (word) => wordVariantLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/variants",
  }
);
