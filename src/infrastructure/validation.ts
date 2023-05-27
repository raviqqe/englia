import configuration from "@/configuration.json";
import { z } from "zod";

export const wordType = z.string().max(configuration.limit.wordLength);

export const tokenType = z.string().max(configuration.limit.tokenLength);
