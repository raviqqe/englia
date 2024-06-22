import { validateWord } from "@dictionary/domain/validation";
import { valibot } from "onerpc/validation";
import { array, nullable, string } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { partOfSpeechLister } from "@/main/edge/part-of-speech-lister.js";
import { rpcServer } from "@/main/edge/rpc-server.js";

export const GET = rpcServer.query(
  validateWord,
  valibot(nullable(array(string()))),
  (word) => partOfSpeechLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/parts-of-speech/v2",
  },
);
