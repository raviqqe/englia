import { array, string } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { partOfSpeechLister, rpcServer } from "@/main/edge.js";

export const runtime = "edge";

export const GET = rpcServer.query(
  validateWord,
  array(string()),
  (word) => partOfSpeechLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/parts-of-speech",
  },
);
