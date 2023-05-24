import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities";
import { wordsOfTheDayLister } from "@/main/server";

export const GET = query(
  z.void(),
  z.array(z.string()),
  () => wordsOfTheDayLister.list(),
  {
    headers: queryRouteHeaders,
    path: "/api/words-of-the-day",
  }
);
