import { z } from "zod";
import { getQueryRouteHeaders } from "@/app/utility.js";
import configuration from "@/configuration.json";
import { validateWords } from "@/domain/validation.js";
import { wordsOfTheDayLister } from "@/main/server.js";
import { server } from "../server.js";

export const GET = server.query(
  z.void(),
  validateWords,
  () => wordsOfTheDayLister.list(),
  {
    headers: getQueryRouteHeaders(
      configuration.wordsOfTheDay.age,
      configuration.wordsOfTheDay.age
    ),
    path: "/api/words-of-the-day",
  }
);
