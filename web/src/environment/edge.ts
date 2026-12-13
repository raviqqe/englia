import { env } from "node:process";
import { validateVariable } from "./utility.js";

export const openAiApiKey = validateVariable(env.OPENAI_API_KEY);
