import { authenticationController } from "./authentication-controller.js";
import { cachedRepositories } from "./cache-repositories.js";
import { SignOutHandler } from "@dictionary/application/application";

export const signOutHandler = new SignOutHandler(
  authenticationController,
  cachedRepositories,
);
