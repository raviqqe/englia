import { z } from "zod";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { partOfSpeechLister } from "@/main/edge.js";
import { rpcServer } from "@/main/edge.js"

export const runtime = "edge";

export const GET = rpcServer.query(
  validateWord,
  z.array(z.string()),
  (word) => partOfSpeechLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/parts-of-speech",
  }
);
