import { type TypedResponse } from "react-router";
import { cachedRedirect } from "../utility.js";

export const loader = (): TypedResponse<never> => cachedRedirect("/definition");
