import { voidType } from "valibot";
import { getQueryRouteHeaders } from "@/app/utility.js";
import configuration from "@/configuration.json";
import { validateWords } from "@/domain/validation.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { wordsOfTheDayLister } from "@/main/edge/words-of-the-day-lister.js";

export const runtime = "edge";

export const GET = rpcServer.query(
  voidType(),
  validateWords,
  () => wordsOfTheDayLister.list(),
  {
    headers: getQueryRouteHeaders(
      configuration.wordsOfTheDay.age,
      configuration.wordsOfTheDay.age,
    ),
    path: "/api/words-of-the-day",
  },
);
