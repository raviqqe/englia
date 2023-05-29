import { z } from "zod";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { partOfSpeechLister } from "@/main/edge.js";
import { server } from "../server.js";

export const runtime = "edge";

export const GET = server.query(
  validateWord,
  z.array(z.string()),
  (word) => partOfSpeechLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/parts-of-speech",
  }
);
