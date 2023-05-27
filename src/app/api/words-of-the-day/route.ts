import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWords } from "@/domain/validation.js";
import { wordsOfTheDayLister } from "@/main/server.js";

export const GET = query(
  z.void(),
  validateWords,
  () => wordsOfTheDayLister.list(),
  {
    headers: queryRouteHeaders,
    path: "/api/words-of-the-day",
  }
);
