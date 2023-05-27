import { z } from "zod";
import configuration from "@/configuration.json";

export const wordType = z.string().max(configuration.limit.wordLength);

export const tokenType = z.string().max(configuration.limit.tokenLength);
