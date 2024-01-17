import { array, string } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { partOfSpeechLister } from "@/main/edge/part-of-speech-lister.js";
import { rpcServer } from "@/main/edge/rpc-server.js";

export const runtime = "experimental-edge";

export const GET = rpcServer.query(
  validateWord,
  array(string()),
  (word) => partOfSpeechLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/parts-of-speech",
  },
);
