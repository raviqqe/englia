import { SignOutHandler } from "@dictionary/application/application";
import { authenticationController } from "./authentication-controller.js";
import { cachedRepositories } from "./cache-repositories.js";

export const signOutHandler = new SignOutHandler(
  authenticationController,
  cachedRepositories,
);
