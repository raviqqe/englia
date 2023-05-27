import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord } from "@/domain/validation.js";
import { partOfSpeechLister } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  validateWord,
  z.array(z.string()),
  (word) => partOfSpeechLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/parts-of-speech",
  }
);
