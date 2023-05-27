import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord } from "@/domain/validation.js";
import { partsOfSpeechLister } from "@/main/edge.js";
import { z } from "zod";

export const runtime = "edge";

export const GET = query(
  validateWord,
  z.array(z.string()),
  (word) => partsOfSpeechLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/parts-of-speech",
  }
);
