import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { wordsOfTheDayLister } from "@/main/server.js";
import { wordType } from "@/infrastructure/validation.js";

export const GET = query(
  z.void(),
  z.array(wordType),
  () => wordsOfTheDayLister.list(),
  {
    headers: queryRouteHeaders,
    path: "/api/words-of-the-day",
  }
);
