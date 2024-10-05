import { type TypedResponse } from "@remix-run/server-runtime";
import { cachedRedirect } from "../utility.js";

export const loader = (): TypedResponse<never> => cachedRedirect("/definition");
