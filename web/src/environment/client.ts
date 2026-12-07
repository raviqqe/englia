import { validateVariable } from "./utility.js";

export const revenuecatApiKey = validateVariable(
  import.meta.env.VITE_REVENUECAT_API_KEY,
);
