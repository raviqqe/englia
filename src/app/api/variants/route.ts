import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities";
import { wordVariantLister } from "@/main/edge";

export const runtime = "edge";

export const GET = query(
  z.string(),
  z.array(z.string()),
  (word) => wordVariantLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/variants",
  }
);
